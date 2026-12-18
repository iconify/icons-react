import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/os-nxu2lo.css';
import '../../css/n/njmoq_b4w.css';
import '../../css/n/nvcjllbuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="os-nxu2lo"/><line x1="8.77" x2="19.53" y1="8.15" y2="5.87"/><line x1="3" x2="3" y1="12.5" y2="20.5"/><path class="njmoq_b4w"/><path class="nvcjllbuw"/></g>`,
		"fallback": "nodo:hand-card",
	});
}

export default Component;
