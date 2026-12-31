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
		"content": `<style>.ahfkppw8g {
  fill: currentColor;
  d: path("M6 18a3 3 0 0 1-3-3c0-.39.098-.773.299-1.108c.133-.222.312-.417.494-.599c.065-.066.145-.133.193-.214C4 13.057 4 13.026 4 13v-3a8 8 0 0 1 16 0v3c0 .026 0 .057.014.079c.048.081.128.148.193.214c.182.182.361.377.494.599c.201.335.299.718.299 1.108a3 3 0 0 1-3 3h-2a4 4 0 0 1-8 0Zm4.707-9.707a.999.999 0 1 0-1.414 1.414L10.586 11l-1.293 1.293a.999.999 0 1 0 1.414 1.414L12 12.414l1.293 1.293a.999.999 0 1 0 1.414-1.414L13.414 11l1.293-1.293a.999.999 0 1 0-1.414-1.414L12 9.586Z");
}
</style><path class="ahfkppw8g"/>`,
		"fallback": "coolicons:bell-close-fill-round",
	});
}

export default Component;
