const awsConfig = {
  Auth: {
    Cognito: {
      userPoolId: 'us-west-2_rz5DMPdzH',
      userPoolClientId: '1uo4l9ki6s97qlupr5vjkel8vh',
      loginWith: {
        username: true,
        email: true,
      },
    },
  },
};

export default awsConfig;