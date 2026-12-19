import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fgt_t7bmm.css';
import '../../css/o/oyzhgubdm.css';
import '../../css/c/ch_55w7-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fgt_t7bmm"/><path class="oyzhgubdm"/><path class="ch_55w7-a"/></g>`,
		"fallback": "fmicon:call-remove-outline",
	});
}

export default Component;
