import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cjyw1zbyz.css';
import '../../css/l/l9lgf6b8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cjyw1zbyz"/><path class="l9lgf6b8e"/><line x1="7.5" x2="7.5" y1="4.5" y2="3"/></g>`,
		"fallback": "nodo:caliper",
	});
}

export default Component;
