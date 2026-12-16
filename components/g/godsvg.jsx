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
		"content": `<style>.dnm_nyb8w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.478 17.656c-.198 4.932-7.563 8.104-7.563 8.104c1.118 3.733 4.932 3.563 4.932 3.563c4.866-.487 6.708.758 6.708.758c2.63-3.678 5.655-3.678 5.655-3.678c-1.447-6.642-4.209-8.747-4.209-8.747c-1.446 1.842-2.762 3.93-2.762 3.93c0-2.023-2.761-3.93-2.761-3.93");
}

.gfti36otz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12.413 16.045C14.508 9.04 20.487 4.51 29.379 9.042");
}

.m3sjolbal {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M9.7 17.722c.452-9.49 10.196-18.077 22.375-10.028m3.075 1.89c1.11.672 2.219 1.933 2.219 1.933m-5.031-.457c1.093.752 1.924 1.78 1.924 1.78");
}

.sn7f5v9ue {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.461 29.216c.296 7.396-14.385 10.733-15.059-8.551C6.002 25.76 4.367 43.5 23.778 43.5S39.21 26.403 39.21 26.403m-24.627-8.434c.79-4.88 4.488-9.716 12.083-7.349");
}

.yrw0j9bes {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.376 24.183c.625 1.085 2.039.954 2.63.197");
}
</style><path class="dnm_nyb8w"/><path class="yrw0j9bes"/><path class="sn7f5v9ue"/><path class="gfti36otz"/><path class="m3sjolbal"/>`,
		"fallback": "arcticons:godsvg",
	});
}

export default Component;
