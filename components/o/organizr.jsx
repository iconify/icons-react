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
		"content": `<style>.apv0k0bxb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.89 31.015a14 14 0 0 1 8.501-20.524");
}

.hrupsjbcc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.767 2.632A21.5 21.5 0 0 1 45.485 22.89m0 2.25C44.91 36.128 36.13 44.909 25.14 45.485m-2.25.001A21.5 21.5 0 0 1 2.633 21.768");
}

.nph5-bcou {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.682 35.682a16.5 16.5 0 0 1-23.334 0m-4.271-7.396a16.5 16.5 0 0 1 15.938-20.77");
}

.uaoipccqx {
  cx: 24.015px;
  cy: 24.015px;
  r: 19px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="uaoipccqx"/><path class="hrupsjbcc"/><path class="nph5-bcou"/><path class="apv0k0bxb"/>`,
		"fallback": "arcticons:organizr",
	});
}

export default Component;
