import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uhqmnbc9b.css';
import '../../css/m/m3s1ukb7x.css';
import '../../css/z/z-d54ibdt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uhqmnbc9b"/><circle class="m3s1ukb7x"/><path class="z-d54ibdt"/></g>`,
		"fallback": "nodo:payroll-check",
	});
}

export default Component;
