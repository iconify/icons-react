import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d0ji5dbgj.css';
import '../../css/z/zs-o75v0h.css';

const viewBox = {"width":4167,"height":2350};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d0ji5dbgj"/><path class="zs-o75v0h"/>`,
		"fallback": "thesvg-color:baskin-robbins",
	});
}

export default Component;
