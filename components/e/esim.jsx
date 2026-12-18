import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ylk9wz-vp.css';
import '../../css/s/s0g6oobmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ylk9wz-vp"/><rect class="s0g6oobmp"/></g>`,
		"fallback": "nodo:esim",
	});
}

export default Component;
