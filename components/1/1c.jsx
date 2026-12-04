import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e3jgc-vnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e3jgc-vnp"/>`,
		"fallback": "thesvg:1c",
	});
}

export default Component;
