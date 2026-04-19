import { ITestimonial } from "./testimonial";

export interface IRestaurantResponse {
  name: string;
  address: string;
  phone: string;
  description: string;
  testimonials: ITestimonial[];
}
