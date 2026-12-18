import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cx-qsf3mc.css';
import '../../css/p/pvhis3buq.css';
import '../../css/c/cckpkbbne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cx-qsf3mc"/><rect class="pvhis3buq"/><line x1="6.25" x2="6.25" y1="13" y2="15.25"/><circle class="cckpkbbne"/></g>`,
		"fallback": "nodo:sewing-machine",
	});
}

export default Component;
