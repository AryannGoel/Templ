import { 
  type Temple, type InsertTemple,
  type Slot, type InsertSlot,
  type Booking, type InsertBooking,
  type LiveMetrics, type InsertLiveMetrics,
  type QueueStatus, type InsertQueueStatus,
  type Notification, type InsertNotification
} from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // Temple operations
  getTemple(id: string): Promise<Temple | undefined>;
  getAllTemples(): Promise<Temple[]>;
  createTemple(temple: InsertTemple): Promise<Temple>;

  // Slot operations
  getSlot(id: string): Promise<Slot | undefined>;
  getSlotsByTemple(templeId: string, date?: string): Promise<Slot[]>;
  createSlot(slot: InsertSlot): Promise<Slot>;
  updateSlotBookings(slotId: string, currentBookings: number): Promise<Slot | undefined>;

  // Booking operations
  getBooking(id: string): Promise<Booking | undefined>;
  getBookingsByUser(userId: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;

  // Live metrics operations
  getLiveMetrics(): Promise<LiveMetrics | undefined>;
  updateLiveMetrics(metrics: Partial<InsertLiveMetrics>): Promise<LiveMetrics>;

  // Queue status operations
  getQueueStatus(): Promise<QueueStatus | undefined>;
  updateQueueStatus(status: Partial<InsertQueueStatus>): Promise<QueueStatus>;

  // Notification operations
  getActiveNotifications(): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
}

export class MemStorage implements IStorage {
  private temples: Map<string, Temple>;
  private slots: Map<string, Slot>;
  private bookings: Map<string, Booking>;
  private liveMetrics: LiveMetrics | null;
  private queueStatus: QueueStatus | null;
  private notifications: Map<string, Notification>;

  constructor() {
    this.temples = new Map();
    this.slots = new Map();
    this.bookings = new Map();
    this.liveMetrics = null;
    this.queueStatus = null;
    this.notifications = new Map();
    
    // Initialize with mock data
    this.initializeMockData();
  }

  private initializeMockData() {
    // Create a default temple
    const defaultTemple: Temple = {
      id: "temple-1",
      name: "Shri Ram Mandir",
      location: "Ayodhya, UP",
      totalCapacity: 500,
      description: "Sacred temple for devotees",
      imageUrl: null
    };
    this.temples.set(defaultTemple.id, defaultTemple);

    // Initialize live metrics
    this.liveMetrics = {
      id: "doc_1",
      liveDevoteeCount: 247,
      zoneDensities: { zoneA: 0.92, zoneB: 0.67, zoneC: 0.31, zoneD: 0.15 },
      lastUpdated: new Date()
    };

    // Initialize queue status
    this.queueStatus = {
      id: "doc_1",
      currentToken: 247,
      displayMessage: "Welcome to Smart Temple. Please maintain social distancing.",
      lastUpdated: new Date()
    };
  }

  // Temple operations
  async getTemple(id: string): Promise<Temple | undefined> {
    return this.temples.get(id);
  }

  async getAllTemples(): Promise<Temple[]> {
    return Array.from(this.temples.values());
  }

  async createTemple(insertTemple: InsertTemple): Promise<Temple> {
    const id = randomUUID();
    const temple: Temple = { ...insertTemple, id };
    this.temples.set(id, temple);
    return temple;
  }

  // Slot operations
  async getSlot(id: string): Promise<Slot | undefined> {
    return this.slots.get(id);
  }

  async getSlotsByTemple(templeId: string, date?: string): Promise<Slot[]> {
    const slots = Array.from(this.slots.values()).filter(slot => slot.templeId === templeId);
    if (date) {
      return slots.filter(slot => slot.date === date);
    }
    return slots;
  }

  async createSlot(insertSlot: InsertSlot): Promise<Slot> {
    const id = randomUUID();
    const slot: Slot = { ...insertSlot, id, currentBookings: 0, isActive: true };
    this.slots.set(id, slot);
    return slot;
  }

  async updateSlotBookings(slotId: string, currentBookings: number): Promise<Slot | undefined> {
    const slot = this.slots.get(slotId);
    if (slot) {
      slot.currentBookings = currentBookings;
      this.slots.set(slotId, slot);
    }
    return slot;
  }

  // Booking operations
  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async getBookingsByUser(userId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(booking => booking.userId === userId);
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const qrCodeData = `${id}-VERIFIED`;
    const booking: Booking = { 
      ...insertBooking, 
      id, 
      qrCodeData,
      status: "active",
      bookingTime: new Date()
    };
    this.bookings.set(id, booking);
    return booking;
  }

  // Live metrics operations
  async getLiveMetrics(): Promise<LiveMetrics | undefined> {
    return this.liveMetrics || undefined;
  }

  async updateLiveMetrics(metrics: Partial<InsertLiveMetrics>): Promise<LiveMetrics> {
    if (!this.liveMetrics) {
      this.liveMetrics = {
        id: "doc_1",
        liveDevoteeCount: 0,
        zoneDensities: {},
        lastUpdated: new Date()
      };
    }
    
    this.liveMetrics = {
      ...this.liveMetrics,
      ...metrics,
      lastUpdated: new Date()
    };
    
    return this.liveMetrics;
  }

  // Queue status operations
  async getQueueStatus(): Promise<QueueStatus | undefined> {
    return this.queueStatus || undefined;
  }

  async updateQueueStatus(status: Partial<InsertQueueStatus>): Promise<QueueStatus> {
    if (!this.queueStatus) {
      this.queueStatus = {
        id: "doc_1",
        currentToken: 1,
        displayMessage: "Welcome to Smart Temple",
        lastUpdated: new Date()
      };
    }
    
    this.queueStatus = {
      ...this.queueStatus,
      ...status,
      lastUpdated: new Date()
    };
    
    return this.queueStatus;
  }

  // Notification operations
  async getActiveNotifications(): Promise<Notification[]> {
    return Array.from(this.notifications.values()).filter(n => n.isActive);
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const id = randomUUID();
    const notification: Notification = { 
      ...insertNotification, 
      id,
      isActive: true,
      createdAt: new Date()
    };
    this.notifications.set(id, notification);
    return notification;
  }
}

export const storage = new MemStorage();
