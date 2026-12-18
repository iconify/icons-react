import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gizpjcqnv.css';
import '../../css/l/lhaalbbgl.css';
import '../../css/u/ueiqnsh5x.css';
import '../../css/q/qddbmobok.css';
import '../../css/k/kk4ry0agr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gizpjcqnv"/><circle class="lhaalbbgl"/><rect class="ueiqnsh5x"/><path class="qddbmobok"/><path class="kk4ry0agr"/></g>`,
		"fallback": "nodo:santa",
	});
}

export default Component;
