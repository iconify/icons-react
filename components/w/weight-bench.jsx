import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/trq-ufo4s.css';
import '../../css/c/crmkpqb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="trq-ufo4s"/><path class="crmkpqb7e"/><line x1="4" x2="19.5" y1="20.25" y2="20.25"/><line x1="7.25" x2="7.25" y1="14.75" y2="20.25"/><line x1="16.5" x2="16.5" y1="10.75" y2="20.25"/></g>`,
		"fallback": "nodo:weight-bench",
	});
}

export default Component;
