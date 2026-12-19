import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i3y2kcb8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i3y2kcb8k"/>`,
		"fallback": "qingicon:square-pencil-corner",
	});
}

export default Component;
