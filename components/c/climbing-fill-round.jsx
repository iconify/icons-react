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
		"content": `<style>.gi8f3ccuo {
  fill: currentColor;
  d: path("M19 3v18a1 1 0 0 1-2 0v-3.586l-3.197-3.197l-2.9 1.45l-.917 5.497a.999.999 0 1 1-1.972-.328l1-6l.005-.032l.001-.001l.661-3.309l-1.039.346l-1.81 2.715a1 1 0 0 1-1.664-1.11l2-3c.123-.185.305-.323.516-.394l3-1A1 1 0 0 1 11 9h3.586L17 6.586V3a1 1 0 0 1 2 0m-9 2a2 2 0 1 1 3.999-.001A2 2 0 0 1 10 5m7 4.414l-1.293 1.293A1 1 0 0 1 15 11h-3.18l-.438 2.191l2.171-1.085a1 1 0 0 1 1.154.187L17 14.586Z");
}
</style><path class="gi8f3ccuo"/>`,
		"fallback": "coolicons:climbing-fill-round",
	});
}

export default Component;
