import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Item {
  id: number;
  name: string;
  quantity: number;
  estimated_value: number;
  room_id: number;
  created_at: string;
}

export interface Room {
  id: number;
  name: string;
  total_value: number;
  items: Item[];
  created_at: string;
}

export interface Dashboard {
  total_contents_value: number;
  coverage_limit: number;
  gap_amount: number;
  status: string;
  rooms: Room[];
}

export interface PriceSuggestion {
  item_name: string;
  suggested_price: number | null;
  found: boolean;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // Rooms
  getRooms(): Observable<Room[]> {
    return this.http.get<Room[]>(`${this.base}/rooms/`);
  }
  createRoom(name: string): Observable<Room> {
    return this.http.post<Room>(`${this.base}/rooms/`, { name });
  }
  deleteRoom(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/rooms/${id}`);
  }

  // Items
  createItem(roomId: number, item: {name: string, quantity: number, estimated_value: number}): Observable<Item> {
    return this.http.post<Item>(`${this.base}/items/room/${roomId}`, item);
  }
  updateItem(id: number, item: Partial<Item>): Observable<Item> {
    return this.http.put<Item>(`${this.base}/items/${id}`, item);
  }
  deleteItem(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/items/${id}`);
  }

  // Dashboard
  getDashboard(): Observable<Dashboard> {
    return this.http.get<Dashboard>(`${this.base}/dashboard`);
  }
  setPolicy(coverage_limit: number): Observable<any> {
    return this.http.post(`${this.base}/policy`, { coverage_limit });
  }

  // Price lookup
  suggestPrice(itemName: string): Observable<PriceSuggestion> {
    return this.http.get<PriceSuggestion>(`${this.base}/price/suggest?item_name=${encodeURIComponent(itemName)}`);
  }
}