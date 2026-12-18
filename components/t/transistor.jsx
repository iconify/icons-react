import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/v/v8vh_7bck.css';
import '../../css/f/fs3z-i_lw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="9.5" x2="9.5" y1="7.5" y2="16.5"/><line x1="3" x2="9.5" y1="12" y2="12"/><path class="v8vh_7bck"/><path class="fs3z-i_lw"/></g>`,
		"fallback": "nodo:transistor",
	});
}

export default Component;
