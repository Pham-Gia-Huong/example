import MockAdapter from "axios-mock-adapter";
import axiosInstance from "./axiosInstance";

const mock = new MockAdapter(axiosInstance, { delayResponse: 1000 });

const MOCK_USERS = {
  id: "1",
  email: "admin@gmail.com",
  password: "123",
};

const generateToken = (userId: string) => {
  return `jwt-${userId}-${Date.now()}`;
};

mock.onPost("/auth/login").reply((config) => {
  console.log("posttt");
  
  const { email, password } = JSON.parse(config.data);

  const hasUser = MOCK_USERS.email === email && MOCK_USERS.password === password;

  if (hasUser) {
    const token = generateToken(MOCK_USERS.id);

    return [
      200,
      {
        token,
        user: {
          email,
          id: MOCK_USERS.id,
        },
      },
    ];
  }

  return [
    401,
    {
      message: "Invalid credentials",
    },
  ];
});

mock.onGet("/auth/profile").reply((config) => {
  console.log("config", config);
  
  const token = config.headers?.Authorization?.split(" ")[1];

  if (token) {
    const userId = token.split("-")[1];
    const hasUser = MOCK_USERS.id === userId;

    if (hasUser) {
      return [
        200,
        {
          token,
          user: {
            email: MOCK_USERS.email,
            id: MOCK_USERS.id,
          },
        },
      ];
    }
  }

  return [
    401,
    {
      message: "Invalid credentials",
    },
  ];
});

export default mock;
