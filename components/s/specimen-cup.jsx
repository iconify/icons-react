import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rnxptdbtx.css';
import '../../css/i/ihe9ocm8l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rnxptdbtx"/><path class="ihe9ocm8l"/><line x1="9.5" x2="14.5" y1="12" y2="12"/><line x1="9.5" x2="13" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:specimen-cup",
	});
}

export default Component;
