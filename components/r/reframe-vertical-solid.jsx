import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iglkqy8mm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iglkqy8mm"/>`,
		"fallback": "iconaut:reframe-vertical-solid",
	});
}

export default Component;
