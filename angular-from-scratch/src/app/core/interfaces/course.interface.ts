export interface ICourse {
  id: number;
  name: string;
  duration: number;
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  semester: number;
}
