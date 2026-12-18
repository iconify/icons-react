import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kes9n7mgr.css';
import '../../css/k/khv3j3boq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kes9n7mgr"/><line x1="12" x2="12" y1="13" y2="20.5"/><path class="khv3j3boq"/></g>`,
		"fallback": "nodo:tuning-fork",
	});
}

export default Component;
