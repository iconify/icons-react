import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oi7nl1u8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oi7nl1u8t"/>`,
		"fallback": "qingicon:square-element-horiz-tl",
	});
}

export default Component;
