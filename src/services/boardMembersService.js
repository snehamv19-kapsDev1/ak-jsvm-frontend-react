// src/api/boardMembersService.js

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://eez0kr1a5d.execute-api.us-west-2.amazonaws.com/dev";

const ENDPOINTS = {
  BOARD_MEMBERS: "/doctors",
//   BOARD_MEMBERS: "/board-members",

};

/**
 * Generic API Request Handler
 */
async function apiRequest(endpoint, options = {}) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      method: options.method || "GET",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("API Request Failed:", error);
    throw error;
  }
}

/**
 * Get All Board Members
 */
export async function getboardMembers() {
  return apiRequest(ENDPOINTS.BOARD_MEMBERS);
}

/**
 * Get Single Board Member
 */
export async function getBoardMemberById(id) {
  return apiRequest(`${ENDPOINTS.BOARD_MEMBERS}/${id}`);
}

/**
 * Create Board Member
 */
export async function createBoardMember(memberData) {
  return apiRequest(ENDPOINTS.BOARD_MEMBERS, {
    method: "POST",
    body: memberData,
  });
}

/**
 * Update Board Member
 */
export async function updateBoardMember(id, memberData) {
  return apiRequest(`${ENDPOINTS.BOARD_MEMBERS}/${id}`, {
    method: "PUT",
    body: memberData,
  });
}

/**
 * Delete Board Member
 */
export async function deleteBoardMember(id) {
  return apiRequest(`${ENDPOINTS.BOARD_MEMBERS}/${id}`, {
    method: "DELETE",
  });
}