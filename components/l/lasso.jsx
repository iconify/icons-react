import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/y9wbbccfr.css';
import '../../css/s/ss3vv2bbs.css';
import '../../css/p/pt-8w_b_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow y9wbbccfr"/><path class="ss3vv2bbs wm-shadow"/><path class="pt-8w_b_x"/></g>`,
		"fallback": "withicons-brutal:lasso",
	});
}

export default Component;
