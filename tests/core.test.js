const request = require('supertest');

jest.mock('../src/services/authService');
jest.mock('../src/services/establecimientoService');
jest.mock('../src/services/dashboardService');
jest.mock('../src/services/notificacionConfigService');

const authService = require('../src/services/authService');
const establecimientoService = require('../src/services/establecimientoService');
const dashboardService = require('../src/services/dashboardService');
const notificacionConfigService = require('../src/services/notificacionConfigService');
const app = require('../src/app');

const mockUsuario = { id: 1, firebaseUid: 'uid-123', email: 'test@sigle.cl', nombre: 'Test', rol: 'PACIENTE' };
const mockEstablecimiento = { id: 1, nombre: 'Hospital Central', tipo: 'HOSPITAL_ALTA', region: 'RM', activo: true };
const mockConfig = { id: 1, tipo: 'EMAIL', activo: true };

// ===== HEALTH =====
describe('GET /actuator/health', () => {
  it('retorna UP', async () => {
    const res = await request(app).get('/actuator/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('UP');
  });
});

// ===== AUTH =====
describe('GET /api/auth/usuario/:uid', () => {
  it('retorna usuario cuando existe', async () => {
    authService.obtenerPorUid.mockResolvedValue(mockUsuario);
    const res = await request(app).get('/api/auth/usuario/uid-123');
    expect(res.status).toBe(200);
    expect(res.body.email).toBe('test@sigle.cl');
  });

  it('retorna 404 cuando no existe', async () => {
    authService.obtenerPorUid.mockResolvedValue(null);
    const res = await request(app).get('/api/auth/usuario/uid-inexistente');
    expect(res.status).toBe(404);
  });
});

describe('POST /api/auth/usuario', () => {
  it('crea o retorna usuario', async () => {
    authService.obtenerOCrearUsuario.mockResolvedValue(mockUsuario);
    const res = await request(app).post('/api/auth/usuario').send({
      firebaseUid: 'uid-123', email: 'test@sigle.cl', nombre: 'Test'
    });
    expect(res.status).toBe(200);
    expect(res.body.rol).toBe('PACIENTE');
  });

  it('retorna 400 si falta firebaseUid', async () => {
    const res = await request(app).post('/api/auth/usuario').send({ email: 'test@sigle.cl' });
    expect(res.status).toBe(400);
  });
});

describe('PUT /api/auth/usuario/:id/rol', () => {
  it('cambia el rol correctamente', async () => {
    authService.cambiarRol.mockResolvedValue({ ...mockUsuario, rol: 'ADMINISTRATIVO' });
    const res = await request(app).put('/api/auth/usuario/1/rol').send({ rol: 'ADMINISTRATIVO' });
    expect(res.status).toBe(200);
    expect(res.body.rol).toBe('ADMINISTRATIVO');
  });
});

// ===== ESTABLECIMIENTOS =====
describe('GET /api/establecimientos', () => {
  it('retorna lista de establecimientos', async () => {
    establecimientoService.listarActivos.mockResolvedValue([mockEstablecimiento]);
    const res = await request(app).get('/api/establecimientos');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].nombre).toBe('Hospital Central');
  });
});

describe('GET /api/establecimientos/:id', () => {
  it('retorna establecimiento por ID', async () => {
    establecimientoService.obtenerPorId.mockResolvedValue(mockEstablecimiento);
    const res = await request(app).get('/api/establecimientos/1');
    expect(res.status).toBe(200);
    expect(res.body.tipo).toBe('HOSPITAL_ALTA');
  });
});

describe('POST /api/establecimientos', () => {
  it('crea establecimiento correctamente', async () => {
    establecimientoService.guardar.mockResolvedValue(mockEstablecimiento);
    const res = await request(app).post('/api/establecimientos').send({
      nombre: 'Hospital Central', tipo: 'HOSPITAL_ALTA', region: 'RM'
    });
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
  });
});

describe('DELETE /api/establecimientos/:id', () => {
  it('elimina (soft delete) establecimiento', async () => {
    establecimientoService.eliminar.mockResolvedValue();
    const res = await request(app).delete('/api/establecimientos/1');
    expect(res.status).toBe(200);
  });
});

// ===== DASHBOARD =====
describe('GET /api/dashboard/metricas', () => {
  it('retorna métricas', async () => {
    dashboardService.obtenerMetricas.mockResolvedValue({ listas: 5, citas: 10 });
    const res = await request(app).get('/api/dashboard/metricas');
    expect(res.status).toBe(200);
    expect(res.body.listas).toBe(5);
  });
});

// ===== NOTIFICACIONES CONFIG =====
describe('GET /api/notificaciones/config', () => {
  it('retorna configuraciones activas', async () => {
    notificacionConfigService.listarActivos.mockResolvedValue([mockConfig]);
    const res = await request(app).get('/api/notificaciones/config');
    expect(res.status).toBe(200);
    expect(res.body[0].tipo).toBe('EMAIL');
  });
});

describe('GET /api/notificaciones/config/:id', () => {
  it('retorna config por ID', async () => {
    notificacionConfigService.obtenerPorId.mockResolvedValue(mockConfig);
    const res = await request(app).get('/api/notificaciones/config/1');
    expect(res.status).toBe(200);
    expect(res.body.activo).toBe(true);
  });
});

describe('PUT /api/notificaciones/config/:id/estado', () => {
  it('cambia estado correctamente', async () => {
    notificacionConfigService.cambiarEstado.mockResolvedValue({ ...mockConfig, activo: false });
    const res = await request(app).put('/api/notificaciones/config/1/estado?activo=false');
    expect(res.status).toBe(200);
    expect(res.body.activo).toBe(false);
  });
});