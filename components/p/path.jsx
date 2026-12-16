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
		"content": `<style>.u259y_brw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.793 4.505a3.8 3.8 0 0 0-1.388.34c-3.808 1.739-8.92 6.258-5.357 21.005c4.108-.666 7.937-.673 10.99-.46c.25-2.695 1.96-7.132 2.18-12.178c.207-4.765-3.15-8.867-6.425-8.707m4.336 22.81c-2.95-.212-6.636-.217-10.604.38q.144.525.302 1.065c2.198 7.52 4.971 10.654 9.312 7.892c2.715-1.728 1.42-6.394.99-9.337m13.336-16.73a3.8 3.8 0 0 1 1.343.49c3.597 2.139 8.192 7.183 3.056 21.46c-4.013-1.106-7.819-1.527-10.877-1.645c.043-2.707-1.178-7.302-.85-12.343c.308-4.76 4.089-8.474 7.328-7.962m-6.776 22.208c2.956.109 6.62.502 10.5 1.524q-.2.506-.415 1.026c-2.997 7.239-6.093 10.054-10.11 6.84c-2.512-2.011-.72-6.511.025-9.39");
}
</style><path class="u259y_brw"/>`,
		"fallback": "arcticons:path",
	});
}

export default Component;
