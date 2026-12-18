import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cr1xsz-0r.css';
import '../../css/c/cq0lg1b7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="cr1xsz-0r"/><path class="cq0lg1b7x"/><line x1="12" x2="12" y1="9.75" y2="14.25"/><line x1="9.75" x2="14.25" y1="12" y2="12"/></g>`,
		"fallback": "nodo:medical-id",
	});
}

export default Component;
