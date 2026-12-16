import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/z22r_qr6m.css';
import '../../css/e/excxppb7v.css';
import '../../css/l/lr-ejzbhb.css';
import '../../css/y/y4ywav-ng.css';
import '../../css/y/yxu8mubiq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow z22r_qr6m"/><path class="excxppb7v wm-shadow"/><path class="lr-ejzbhb"/><path class="y4ywav-ng"/><path class="yxu8mubiq"/></g>`,
		"fallback": "withicons-brutal:gift-stack",
	});
}

export default Component;
