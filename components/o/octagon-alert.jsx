import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/homs_ubrp.css';
import '../../css/x/xjz3q7b1c.css';
import '../../css/x/xgihi-b8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="homs_ubrp"/><path class="xjz3q7b1c"/><path class="xgihi-b8v"/></g>`,
		"fallback": "kubai-line:octagon-alert",
	});
}

export default Component;
