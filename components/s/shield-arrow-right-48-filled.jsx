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
		"content": `<style>.et2_0bbzj {
  fill: currentColor;
  d: path("M35 24c6.075 0 11 4.925 11 11s-4.925 11-11 11s-11-4.925-11-11s4.925-11 11-11M24.005 44h-.01l.005-.001zm-.65-39.816c.4-.25.9-.24 1.3 0c8.74 5.341 16.153 6.306 16.244 6.319c.63.08 1.1.61 1.101 1.24v12.259l-.001.041A12.94 12.94 0 0 0 35 22c-7.18 0-13 5.82-13 13a12.95 12.95 0 0 0 3.285 8.635c-.546.198-.88.302-.93.315c-.118.04-.237.049-.355.049s-.237-.02-.355-.049c-.186-.052-4.435-1.362-8.743-4.42C9.081 35.4 6 30.021 6 24.002V11.743c0-.63.47-1.16 1.1-1.24c.089-.002 7.503-.977 16.255-6.32m14.352 25.109a1 1 0 1 0-1.414 1.414L39.586 34H28a1 1 0 0 0 0 2h11.586l-3.293 3.293a1 1 0 1 0 1.414 1.414l5-5a1 1 0 0 0 0-1.414z");
}
</style><path class="et2_0bbzj"/>`,
		"fallback": "fluent:shield-arrow-right-48-filled",
	});
}

export default Component;
