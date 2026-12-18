import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z_0q1g2an.css';
import '../../css/x/xnlxzbcop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z_0q1g2an"/><line x1="5" x2="19" y1="10" y2="10"/><path class="xnlxzbcop"/></g>`,
		"fallback": "nodo:globe-pin",
	});
}

export default Component;
