
export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  document: string;
  zipCode: string;
}

export interface Material {
  id: string;
  name: string;
  unitPrice: number;
  unit: string;
}

export interface ServiceType {
  id: string;
  name: string;
  baseLaborPrice: number;
  unit: string;
}

export interface ScheduleTask {
  id: string;
  description: string;
  startDate: string;
  endDate: string;
  status: 'Pendente' | 'Em andamento' | 'Concluído';
}

export interface BudgetServiceItem {
  serviceId: string;
  quantity: number;
  unitPrice: number;
}

export interface BudgetMaterialItem {
  materialId: string;
  quantity: number;
  unitPrice: number;
}

export interface Budget {
  id: string;
  clientId: string;
  serviceItems: BudgetServiceItem[];
  materialItems: BudgetMaterialItem[];
  schedule: ScheduleTask[];
  status: 'Pendente' | 'Aprovado' | 'Concluído';
  date: string;
  totalLabor: number;
  totalMaterials: number;
  grandTotal: number;
}

export enum View {
  Dashboard = 'dashboard',
  Clients = 'clients',
  Materials = 'materials',
  Services = 'services',
  Budgets = 'budgets',
  Tracking = 'tracking',
}
