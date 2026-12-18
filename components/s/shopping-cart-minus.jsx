import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/on07c_b4u.css';
import '../../css/s/sfmrl_bqa.css';
import '../../css/w/wu65xvbhm.css';
import '../../css/l/lxln79w7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="on07c_b4u"/><path class="sfmrl_bqa"/><path class="wu65xvbhm"/><path class="lxln79w7n"/></g>`,
		"fallback": "kubai-line:shopping-cart-minus",
	});
}

export default Component;
