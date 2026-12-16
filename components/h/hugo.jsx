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
		"content": `<style>.pt70f45cb {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.083 4.546c2.579-1.377 5.188-1.44 7.834 0m0 38.908c-2.578 1.377-5.188 1.44-7.834 0m17.884-33.105c2.683 1.616 3.791 3.97 3.917 6.785m0 13.733c-.099 2.913-1.338 5.21-3.917 6.785m-27.934 0c-2.602-1.583-3.813-3.894-3.917-6.785m0-13.734c.079-2.996 1.42-5.236 3.917-6.785l10.05-5.802m7.834 0l10.051 5.803m3.916 6.784v13.734m-3.917 6.785l-10.05 5.802m-7.834 0l-10.05-5.803m-3.917-6.784V17.133m21.48 3.367h-7v-8h-5v23h5v-10m7-5v-8h5v23h-5v-10m-7 0h7");
}
</style><path class="pt70f45cb"/>`,
		"fallback": "arcticons:hugo",
	});
}

export default Component;
