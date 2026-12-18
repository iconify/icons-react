import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gsglutk1w.css';
import '../../css/c/c3_v3xb1o.css';
import '../../css/o/o8sjkrwmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="gsglutk1w"/><line x1="16" x2="20" y1="4" y2="8"/><line x1="20" x2="16" y1="4" y2="8"/><path class="c3_v3xb1o"/><path class="o8sjkrwmm"/><line x1="15.5" x2="19" y1="15.5" y2="19"/><line x1="19" x2="15.5" y1="15.5" y2="19"/></g>`,
		"fallback": "nodo:strategy",
	});
}

export default Component;
