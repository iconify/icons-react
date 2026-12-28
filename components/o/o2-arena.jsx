import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m3x1hm6tb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m3x1hm6tb"/>`,
		"fallback": "cbi:o2-arena",
	});
}

export default Component;
