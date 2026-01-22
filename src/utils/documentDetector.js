export function detectAndWarpDocument(canvasEl) {
  const inputMat = cv.imread(canvasEl);

  const grayMat = new cv.Mat();
  const edgeMat = new cv.Mat();

  cv.cvtColor(inputMat, grayMat, cv.COLOR_RGBA2GRAY);
  cv.Canny(grayMat, edgeMat, 75, 200);

  const contourList = new cv.MatVector();
  const hierarchyMat = new cv.Mat();

  cv.findContours(
    edgeMat,
    contourList,
    hierarchyMat,
    cv.RETR_LIST,
    cv.CHAIN_APPROX_SIMPLE
  );

  let chosenQuad = null;
  let largestArea = 0;

  for (let idx = 0; idx < contourList.size(); idx++) {
    const currentContour = contourList.get(idx);
    const perimeter = cv.arcLength(currentContour, true);

    const polygon = new cv.Mat();
    cv.approxPolyDP(currentContour, polygon, 0.02 * perimeter, true);

    if (polygon.rows === 4) {
      const contourSize = cv.contourArea(currentContour);
      if (contourSize > largestArea) {
        largestArea = contourSize;
        chosenQuad = polygon;
      }
    }
  }

  if (!chosenQuad) return null;

  return inputMat;
}
