import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/khrt4pg9h.css';
import '../../css/r/rffa83p1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="khrt4pg9h"/><path class="rffa83p1b"/></g>`,
		"fallback": "nodo:arrow-u-down-right",
	});
}

export default Component;
