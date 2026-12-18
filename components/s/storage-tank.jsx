import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/desm6yxpu.css';
import '../../css/m/mjftn2inb.css';
import '../../css/z/z-vu8-p5g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="desm6yxpu"/><path class="mjftn2inb"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/><path class="z-vu8-p5g"/><line x1="7.75" x2="7.75" y1="6.5" y2="16"/><line x1="16.25" x2="16.25" y1="6.5" y2="16"/></g>`,
		"fallback": "nodo:storage-tank",
	});
}

export default Component;
