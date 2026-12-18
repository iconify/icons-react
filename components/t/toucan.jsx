import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t0lf37x1v.css';
import '../../css/t/txnn-xbgj.css';
import '../../css/v/v69n_-brd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t0lf37x1v"/><path class="txnn-xbgj"/><circle class="v69n_-brd"/></g>`,
		"fallback": "nodo:toucan",
	});
}

export default Component;
