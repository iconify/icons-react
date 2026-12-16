import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/h9cb_y5wz.css';
import '../../css/t/turk_cbji.css';
import '../../css/b/bjjpnkg2y.css';
import '../../css/u/ut4mu4bys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="h9cb_y5wz wm-shadow"/><path class="turk_cbji wm-shadow"/><path class="bjjpnkg2y"/><path class="ut4mu4bys"/></g>`,
		"fallback": "withicons-brutal:peach",
	});
}

export default Component;
