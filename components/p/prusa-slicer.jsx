import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zwp8u4bnp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zwp8u4bnp"/>`,
		"fallback": "cbi:prusa-slicer",
	});
}

export default Component;
