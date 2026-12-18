import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gex-jpeer.css';
import '../../css/f/fdd-rs1xc.css';
import '../../css/t/t0cgwhbkl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gex-jpeer"/><circle class="fdd-rs1xc"/><path class="t0cgwhbkl"/></g>`,
		"fallback": "nodo:security-tag",
	});
}

export default Component;
