import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/knibmmbfq.css';
import '../../css/f/ff4i9bbth.css';
import '../../css/p/p26ix-97e.css';
import '../../css/c/cr6l0t9bv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="knibmmbfq"/><path class="ff4i9bbth"/><path class="p26ix-97e"/><path class="cr6l0t9bv"/></g>`,
		"fallback": "kubai-line:shopping-cart",
	});
}

export default Component;
