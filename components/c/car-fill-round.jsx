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
		"content": `<style>.prp9tux5d {
  fill: currentColor;
  d: path("M9 19v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1.171A3 3 0 0 1 3 16v-5a1 1 0 0 1 0-2h.393q.063-.148.135-.292L5 5.764A5 5 0 0 1 9.472 3h5.056A5 5 0 0 1 19 5.764l1.472 2.944q.072.144.135.292H21a1 1 0 0 1 0 2v5c0 1.27-.803 2.405-2 2.829V20a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1ZM6.789 6.658L5.618 9h12.764l-1.171-2.342c-.25-.5-.634-.92-1.111-1.213l-.003-.002A3 3 0 0 0 14.528 5H9.472c-.554 0-1.096.153-1.569.443l-.003.002l-.011.006l-.002.002a3 3 0 0 0-1.098 1.205M8 13a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Zm8.01 0H16a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2");
}
</style><path class="prp9tux5d"/>`,
		"fallback": "coolicons:car-fill-round",
	});
}

export default Component;
