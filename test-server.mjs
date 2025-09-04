import express from 'express';
import cors from 'cors';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Endpoint para probar validaciones
app.post('/api/completion', (req, res) => {
  console.log('🎯 Body recibido:');
  console.log('===============================');
  console.log('📝 Input:', req.body.input);
  console.log('⚙️ Params:', JSON.stringify(req.body.params, null, 2));
  console.log('===============================');
  
  const params = req.body.params || {};
  
  // Validar parámetros
  const validations = [];
  
  if (params.temperature < 0 || params.temperature > 2) {
    validations.push('❌ Temperatura fuera de rango [0, 2]');
  }
  
  if (params.top_p && (params.top_p < 0 || params.top_p > 1)) {
    validations.push('❌ Top-P fuera de rango [0, 1]');
  }
  
  if (params.top_k && (params.top_k < 0 || params.top_k > 20)) {
    validations.push('❌ Top-K fuera de rango [0, 20]');
  }
  
  if (params.top_p > 0 && params.top_k > 0) {
    validations.push('❌ Top-P y Top-K no pueden estar activos al mismo tiempo');
  }
  
  const validEfforts = ['minimal', 'low', 'medium', 'high'];
  if (!validEfforts.includes(params.reasoning_effort)) {
    validations.push('❌ Reasoning Effort inválido. Debe ser: minimal, low, medium o high');
  }
  
  if (validations.length > 0) {
    console.log('🚨 ERRORES DE VALIDACIÓN:');
    validations.forEach(error => console.log(error));
    console.log('===============================\n');
  } else {
    console.log('✅ Todas las validaciones pasaron correctamente!');
    console.log('===============================\n');
  }
  
  // Respuesta simulada
  const samplingInfo = params.top_p > 0 ? `top_p: ${params.top_p}` : 
                      params.top_k > 0 ? `top_k: ${params.top_k}` : 'Sin sampling específico';
  
  const response = {
    message: `¡Formato de body correcto! 

Body recibido:
{
  "input": "${req.body.input}",
  "params": {
    "temperature": ${params.temperature},
    "${params.top_p ? 'top_p' : 'top_k'}": ${params.top_p || params.top_k || 'no enviado'},
    "reasoning_effort": "${params.reasoning_effort}"
  }
}

${validations.length === 0 ? '✅ Validaciones OK!' : '❌ Errores encontrados'}`
  };
  
  // Simular delay de procesamiento
  setTimeout(() => {
    res.json(response);
  }, 1000);
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor de prueba corriendo en http://localhost:${PORT}`);
  console.log('📡 Endpoint disponible: POST /api/completion');
  console.log('🎯 Probando validaciones de parámetros...\n');
});
