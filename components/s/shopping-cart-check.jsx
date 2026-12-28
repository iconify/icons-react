import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nz7cr-b9d.css';
import '../../css/l/larq-w4hh.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/b/bbd8kbchh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nz7cr-b9d"/><path class="larq-w4hh"/><path class="wu65xvbhm"/><path class="bbd8kbchh"/></g>`,
		"fallback": "kubai-line:shopping-cart-check",
	});
}

export default Component;
