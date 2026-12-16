import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zmlg4-bgh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zmlg4-bgh"/>`,
		"fallback": "withicons:caravan-gloss",
	});
}

export default Component;
