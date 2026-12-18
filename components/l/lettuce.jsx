import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ulvxzjb2d.css';
import '../../css/p/phzouaccc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ulvxzjb2d"/><path class="phzouaccc"/><line x1="12" x2="12" y1="9" y2="19.5"/></g>`,
		"fallback": "nodo:lettuce",
	});
}

export default Component;
