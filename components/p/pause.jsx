import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i0cwsgbbf.css';
import '../../css/l/llf5u8iug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i0cwsgbbf"/><path class="llf5u8iug"/></g>`,
		"fallback": "biskit:pause",
	});
}

export default Component;
