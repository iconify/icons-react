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
		"content": `<style>.s9ikcmbfb {
  fill: currentColor;
  d: path("M11.994 9H8.017q.035-1.097.164-2.187c.108-.916.265-1.831.528-2.716c.172-.582.401-1.227.774-1.718C9.599 2.228 9.789 2 10 2c.158 0 .318.027.461.096c.61.294.919 1.292 1.07 1.895c.221.883.316 1.795.378 2.701c.053.768.074 1.538.085 2.308M7.143 2.521c-.352.856-.578 1.768-.743 2.676A26 26 0 0 0 6.016 9H2.058a8.03 8.03 0 0 1 5.085-6.479M17.928 9h-3.934c-.016-1.218-.058-2.438-.2-3.648c-.106-.906-.264-1.819-.574-2.68a8.01 8.01 0 0 1 4.698 6.185q.01.07.01.143M2.057 11h3.959c.034 1.275.162 2.546.384 3.802c.165.907.39 1.818.741 2.673A8.03 8.03 0 0 1 2.057 11m5.96 0H12v2.965q-.063.075-.14.137a5 5 0 0 0-1.167 1.346a5 5 0 0 0-.621 1.669a1 1 0 0 1-.449.669c-.903-.94-1.308-3.466-1.442-4.599A26 26 0 0 1 8.017 11M20 15.171A3 3 0 0 1 22 18v1a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-1c0-1.27.803-2.405 2-2.829V15a3 3 0 1 1 6 0ZM16 15h2a1 1 0 0 0-2 0m-1 2a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1Z");
}
</style><path class="s9ikcmbfb"/>`,
		"fallback": "coolicons:globe-lock-corner-fill-round",
	});
}

export default Component;
