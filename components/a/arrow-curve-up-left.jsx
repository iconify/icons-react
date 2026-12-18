import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nef60hbtf.css';
import '../../css/r/rv8h_86pb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nef60hbtf"/><path class="rv8h_86pb"/></g>`,
		"fallback": "nodo:arrow-curve-up-left",
	});
}

export default Component;
