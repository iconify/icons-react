import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.fhxv0fbow {
  cx: 18.387px;
  cy: 22.566px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.477px;
  ry: 1.4px;
}

.giqoivo9n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.648 27.981c0 .773-.661 1.4-1.477 1.4s-1.478-.627-1.478-1.4s.662-1.22 1.478-1.22s1.477.447 1.477 1.22");
}

.m2zanjesi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M8.97 16.783q3.135-3.492 4.84-7.817q2.782 4.438 4.374 5.305c2.522.133 4.393-.385 7.91.744c2.373-1.625 2.691-3.845 4.747-5.77c1.406 2.138 1.412 4.425 2.699 6.794m3.163 9.306c2.988-.551 6.375-.837 8.934-1.675m-8.655 4.747c2.083.723 4.78.603 6.701 1.489M5.34 28.975c2.048-.372 3.614-.825 6.143-1.117m-.465-3.629c-2.665-.94-5.9-.79-8.655-1.769m7.911 10.981c.844 1.295 2.368 2.577 3.57 3.004c5.506 1.956 8.576 2.856 11.491 2.52c4.74-.545 6.544-2.452 7.833-3.011m-7.818-3.537c-.87.352-1.504.326-1.92-.13c-.572-.633-.615-1.947-.9-2.95l-.097.02c.145.995.033 2.754-2.574 2.687");
}

.rovsenbpr {
  cx: 28.652px;
  cy: 23.577px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.477px;
  ry: 1.4px;
}
</style><path class="m2zanjesi"/><ellipse class="fhxv0fbow"/><ellipse class="rovsenbpr"/><path class="giqoivo9n"/>`,
		"fallback": "arcticons:nonogram-alt",
	});
}

export default Component;
