import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nfi5e4b4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nfi5e4b4f primary"/>`,
		"fallback": "iconaut:conjunction-duotone",
	});
}

export default Component;
