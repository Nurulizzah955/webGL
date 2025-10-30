var gl, 
shaderProgram;

initGL();
createShaders();
draw();

function initGL() {
  var canvas = document.getElementById("canvas");
  gl = canvas.getContext("webgl");
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.clearColor(1, 1, 1, 1);
}

function createShaders() {
  // Vertex shader
  var vs = "";
  vs += "attribute vec4 coords;";
  vs += "attribute float pointSize;";
  vs += "void main(void) {";
  vs += "  gl_Position = coords;";
  vs += "  gl_PointSize = pointSize;";
  vs += "}";

  var vertexShader = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(vertexShader, vs);
  gl.compileShader(vertexShader);

  // Fragment shader
  var fs = "";
  fs += "precision mediump float;";
  fs += "uniform vec4 color;";
  fs += "void main(void) {";
  fs += "  gl_FragColor = color;";
  fs += "}";

  var fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(fragmentShader, fs);
  gl.compileShader(fragmentShader);

  // Buat dan link program shader
  shaderProgram = gl.createProgram();
  gl.attachShader(shaderProgram, vertexShader);
  gl.attachShader(shaderProgram, fragmentShader);
  gl.linkProgram(shaderProgram);
  gl.useProgram(shaderProgram);
}

function draw() {
  gl.clear(gl.COLOR_BUFFER_BIT);

  // Koordinat titik (x, y, z, w)
  var vertices = new Float32Array([0.0, 0.0, 0.0, 1.0]);

  // Buat buffer dan isi data
  var buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

  // Hubungkan ke atribut coords
  var coordsLoc = gl.getAttribLocation(shaderProgram, "coords");
  gl.vertexAttribPointer(coordsLoc, 4, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(coordsLoc);

  // Kirim ukuran titik
  var pointSizeLoc = gl.getAttribLocation(shaderProgram, "pointSize");
  gl.vertexAttrib1f(pointSizeLoc, 60.0); // 60 piksel

  // Kirim warna
  var colorLoc = gl.getUniformLocation(shaderProgram, "color");
  gl.uniform4f(colorLoc, 1.0, 0.0, 1.0, 1.0); // merah

  // Gambar titik
  gl.drawArrays(gl.POINTS, 0, 1);
}