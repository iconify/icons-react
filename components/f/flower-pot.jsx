import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eu-rtcctz.css';
import '../../css/t/t2zpj6qjf.css';
import '../../css/o/o5zu_m1od.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eu-rtcctz"/><line x1="12" x2="12" y1="11.25" y2="14.5"/><rect class="t2zpj6qjf"/><path class="o5zu_m1od"/></g>`,
		"fallback": "nodo:flower-pot",
	});
}

export default Component;
