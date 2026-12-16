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
		"content": `<style>.f0zfkebzt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 39.999c0 2 2 2.5 4 2.5h28c3 0 5 0 5-2.5M31 19.599c-6.81-4.43-11.6-5.36-16.1-.082m-.3-12.368c3.92-3.08 13.2-1.35 16.2 1.19");
}

.t04m-8udv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.2 15.499c.1-3.7-1.07-6.27-2.26-5.19c-2.06 1.85-3.99.614-1.24-1.06c.568-.999-1.38-1.24-2.61-.484c-2.09 1.28-2.73.005-1.42-1.63");
}

.vljoy4dkk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.5 39.999c1.75-6.5 11-1.5 15.5 0c4.5 1.25 10.5-9 21.5 0m-18.6-26.2c5.426.159 9.585 1.674 9.58 3.49c.005 1.815-4.154 3.33-9.58 3.49c-5.44.166-10.355-1.087-11.3-2.88c-.948-1.788 2.36-3.52 7.62-3.99m13.28 9.39c-.001 1.25-2.002 2.405-5.25 3.03s-7.251.625-10.5 0s-5.249-1.78-5.25-3.03m21-6v6m-21-6v6m2 2.1v12.2m17-12.2v11.1");
}

.ydk-e_bpg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M22.1 15.299c-.001-2.53-.812-5.56.978-5.99c.745-.175 3.32 3.06 4.02 2.62c.579-.37-1.62-2.31-1.56-2.85c.897 0 3.27-.083 3.96.337c.618.375 1.72.294 1.28-1.07");
}
</style><path class="vljoy4dkk"/><path class="f0zfkebzt"/><path class="t04m-8udv"/><path class="ydk-e_bpg"/>`,
		"fallback": "arcticons:gluetun",
	});
}

export default Component;
