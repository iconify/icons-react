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
		"content": `<style>.fic1uqh3g {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.04 36.528h-7.977v-7.857h7.977zm-7.977 6.165H10.02v-6.165h6.043zm-6.043-6.165H4.944v-5.077h5.076z");
}

.vdoe4qy6r {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.91 44.498v-7.977c8.46 0 14.99-8.34 11.73-17.16c-1.21-3.263-3.747-5.923-7.131-7.13c-8.703-3.144-17.04 3.384-17.04 11.72H3.492c0-13.29 12.94-23.81 27.08-19.45a19.78 19.78 0 0 1 12.94 12.93c4.352 14.14-6.165 27.07-19.58 27.07z");
}
</style><path class="vdoe4qy6r"/><path class="fic1uqh3g"/>`,
		"fallback": "arcticons:digitalocean",
	});
}

export default Component;
