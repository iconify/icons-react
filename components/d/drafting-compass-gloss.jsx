import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ezn_jbc-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ezn_jbc-b"/>`,
		"fallback": "withicons:drafting-compass-gloss",
	});
}

export default Component;
