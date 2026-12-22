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
		"content": `<style>.g5mvd6bjc {
  fill: currentColor;
  d: path("m12.882 10.467l1.479-3.945a2.29 2.29 0 0 1 3.76-.815l3 3A3 3 0 0 1 22 10.828V14a2 2 0 0 1-2 2h-.382a2 2 0 0 1-1.789-1.106l-.723-1.447a1 1 0 1 1 1.788-.894L19.618 14H20v-3.172a1 1 0 0 0-.293-.707l-3-3a.287.287 0 0 0-.473.103L14 13.181v1.99A3.001 3.001 0 0 1 13 21H5a3 3 0 1 1 0-6V9.5A2.5 2.5 0 0 1 7.5 7h.672a3 3 0 0 1 2.121.879ZM8 9a1 1 0 0 0-1 1v2h4.586L8.879 9.293A1 1 0 0 0 8.172 9Zm-3 8a1 1 0 0 0 0 2h8a1 1 0 0 0 0-2Z");
}
</style><path class="g5mvd6bjc"/>`,
		"fallback": "coolicons:excavator-fill-round",
	});
}

export default Component;
