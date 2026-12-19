import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wlvdu8-bv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wlvdu8-bv"/>`,
		"fallback": "fmicon:bluetooth-twotone",
	});
}

export default Component;
