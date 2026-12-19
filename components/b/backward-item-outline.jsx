import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/ha6df8exi.css';
import '../../css/f/f_c-p6ncs.css';
import '../../css/i/i_t8pvbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ha6df8exi"/><path class="f_c-p6ncs"/><path class="i_t8pvbht"/></g>`,
		"fallback": "fmicon:backward-item-outline",
	});
}

export default Component;
