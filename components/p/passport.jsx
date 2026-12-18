import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';
import '../../css/l/l-utumosc.css';
import '../../css/p/pea-3ybrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="nh234736g"/><circle class="l-utumosc"/><line x1="7.25" x2="16.75" y1="9.75" y2="9.75"/><path class="pea-3ybrh"/><line x1="9" x2="15" y1="17.75" y2="17.75"/></g>`,
		"fallback": "nodo:passport",
	});
}

export default Component;
