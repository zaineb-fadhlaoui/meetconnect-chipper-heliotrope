import axios from 'axios';
import type { AxiosInstance, AxiosError } from 'axios';
import { toast } from 'react-hot-toast';

class HttpClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: 'http://localhost:8000/api',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      timeout: 10000
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    this.client.interceptors.response.use(
      response => response,
      (error: AxiosError) => {
        if (!error.response) {
          const message = 'Network error. Please check your connection.';
          toast.error(message);
          return Promise.reject(new Error(message));
        }

        const errorMessage = this.getErrorMessage(error);
        toast.error(errorMessage);
        return Promise.reject(new Error(errorMessage));
      }
    );
  }

  private getErrorMessage(error: AxiosError): string {
    if (error.response?.data && typeof error.response.data === 'object') {
      const data = error.response.data as Record<string, any>;
      return data.message || 'An unexpected error occurred';
    }
    return 'An unexpected error occurred';
  }

  public async get<T>(url: string) {
    const response = await this.client.get<T>(url);
    return response.data;
  }

  public async post<T>(url: string, data?: any) {
    const response = await this.client.post<T>(url, data);
    return response.data;
  }

  public async put<T>(url: string, data: any) {
    const response = await this.client.put<T>(url, data);
    return response.data;
  }

  public async delete<T>(url: string) {
    const response = await this.client.delete<T>(url);
    return response.data;
  }
}

export const httpClient = new HttpClient();