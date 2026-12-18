import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hjpy2fbbt.css';
import '../../css/o/olak4b4ov.css';
import '../../css/x/xhflx0cfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hjpy2fbbt"/><path class="olak4b4ov"/><line x1="6" x2="10" y1="13" y2="13"/><circle class="xhflx0cfj"/></g>`,
		"fallback": "nodo:scratch-card",
	});
}

export default Component;
