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
		"content": `<style>.gt2cnh8dz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.11 24.024c-1.788.864-3.69 1.07-5.569.392s-3.351-2.076-4.04-3.834m11.43 2.882a3 3 0 0 1 4.243 0m2.27-.587a1.5 1.5 0 0 0 .093 2.12a1.5 1.5 0 0 1 .092 2.118");
}

.t9rywy9gh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.633 17.298c-.358.016-.761.106-1.228.289c-1.543.605-2.303 2.547-1.698 4.09c1.075 2.742 2.51 4.867 5.815 6.06c4.006 1.447 5.9.256 8.193-.811c1.253-.583 2.958-.485 4.266 1.78c1.205 2.087 3.86 2.74 5.605.994c.528-.528.815-1.471.912-2.572c2.062 1.244 4.478 1.277 5.989 1.277c1.85 0 5.585-.363 7.548-4.074a4 4 0 0 0-1.664-5.406c-1.194-.632-1.764-.632-3.049-.287c-1.395.43-1.673 1.78-3.289 1.78c-2.058 0-3.424-3.1-6.675-.708q-.318.235-.577.517q-.046-.05-.093-.095c-.123-.113-1.632-1.971-5.096-1.971c-5.57 0-6.705 3.135-10.031 1.934c-2.362-.853-2.993-2.887-4.928-2.797m12.938 4.132v3m1.25-3v1.75m-6.961-1.5v.5m1.25-.5v.5m10.39-.75v1");
}

.y28efbbzp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.023 21.43v3.255a1.75 1.75 0 0 1 2.988-1.238a4.76 4.76 0 0 0 7.489-.986");
}
</style><path class="gt2cnh8dz"/><path class="t9rywy9gh"/><path class="y28efbbzp"/>`,
		"fallback": "arcticons:jalan",
	});
}

export default Component;
