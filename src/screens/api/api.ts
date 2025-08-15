import axios from "axios";




const BASE_URL = "http://192.168.31.172:5000";
 // your LAN IP

interface SendOtpResponse {
  success: boolean;
  message: string;
}

export const sendOtp = async (phone: string): Promise<SendOtpResponse> => {
  try {
    const response = await axios.post<SendOtpResponse>(
      `${BASE_URL}/api/partners/send-otp`,
      { phone }
    );
    return response.data;
  } catch (error: any) {
    console.error("Send OTP Error:", error.response?.data || error.message);
    throw error;
  }
};
