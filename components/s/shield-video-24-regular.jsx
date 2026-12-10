import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.jl-xjcc0y {
  fill: currentColor;
  d: path("M18.5 11.5A2.5 2.5 0 0 1 21 14v1h.5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5v-5a1.5 1.5 0 0 1 1.5-1.5h.5v-1a2.5 2.5 0 0 1 2.5-2.5M12.01 22H12l.005-.001zm-.4-19.89c.24-.15.54-.15.78 0c4.28 2.62 7.89 2.99 7.93 2.99c.38.04.68.36.68.75v5.706a3.5 3.5 0 0 0-1.49-.905V6.5c-1.27-.22-4.15-.91-7.5-2.87C8.66 5.6 5.77 6.28 4.51 6.5V12c0 5.53 6.25 8.02 7.5 8.46c.208-.073.555-.206.99-.399v1.443q0 .093.009.183c-.44.172-.729.264-.79.283a.8.8 0 0 1-.429 0C11.43 21.86 3 19.24 3 12V5.85c0-.39.29-.71.68-.75c.04 0 3.65-.38 7.93-2.99M18.5 18a1 1 0 1 0 0 2a1 1 0 0 0 0-2m0-5a1 1 0 0 0-1 1v1h2v-1a1 1 0 0 0-1-1");
}
</style><path class="jl-xjcc0y"/>`,
		"fallback": "fluent:shield-video-24-regular",
	});
}

export default Component;
