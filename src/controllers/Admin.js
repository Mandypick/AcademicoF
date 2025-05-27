import Store from '@/store';
import Fetch from '@/fetch';

const Controller = {
  login_admin: async function (password) {
    const response = await Fetch.post('/admin/login-admin', { password });
    return response;
  },
  update_logros: async function (options) {
    const response = await Fetch.post('/admin/update-logros', { lectivo_id: options.lectivo_id, sede_id: options.sede_id });
    return response;
  }
};

export default Controller;
