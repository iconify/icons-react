import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="nh234736g"/><line x1="4.5" x2="19.5" y1="9" y2="9"/><line x1="9" x2="15" y1="5.75" y2="5.75"/><line x1="8" x2="16" y1="13" y2="13"/><line x1="8" x2="13" y1="16.75" y2="16.75"/></g>`,
		"fallback": "nodo:page-header",
	});
}

export default Component;
