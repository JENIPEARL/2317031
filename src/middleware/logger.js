import axios from "axios";

const LOG_API = "http://4.224.186.213/evaluation-service/logs";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzE3MDMxQG5lYy5lZHUuaW4iLCJleHAiOjE3ODI5NjkyNjgsImlhdCI6MTc4Mjk2ODM2OCwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImUzZjcyNTIzLTY5MGQtNGNjMi1iYTJkLWZjNTZmNGJjMWI3NiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImplbmkgcGVhcmwiLCJzdWIiOiJkZWI3MjJlYy00YmI4LTQ1YmItODIzZi1mOWE2MzY3ODFmYWEifSwiZW1haWwiOiIyMzE3MDMxQG5lYy5lZHUuaW4iLCJuYW1lIjoiamVuaSBwZWFybCIsInJvbGxObyI6IjIzMTcwMzEiLCJhY2Nlc3NDb2RlIjoiRVJ6VXl4IiwiY2xpZW50SUQiOiJkZWI3MjJlYy00YmI4LTQ1YmItODIzZi1mOWE2MzY3ODFmYWEiLCJjbGllbnRTZWNyZXQiOiJzUHRGc3VaZ3dHVnFzanJDIn0.SwEbPIfq0Ff-xfmVIRoT8B9kS3SKo5-QVJnHHFsvLvI";

export const log = async (level, pkg, message) => {
  try {
    await axios.post(
      LOG_API,
      {
        stack: "frontend",
        level: level,
        package: pkg,
        message: message,
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
  }
};