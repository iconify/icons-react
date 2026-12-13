import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wqmd88bzf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary wqmd88bzf"/>`,
		"fallback": "iconaut:stability-ai-duotone",
	});
}

export default Component;
