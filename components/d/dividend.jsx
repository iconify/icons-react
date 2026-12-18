import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h49cvnuyt.css';
import '../../css/c/crc1j1oau.css';
import '../../css/e/e3vj2tb_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h49cvnuyt"/><line x1="10" x2="5.05" y1="14" y2="18.95"/><circle class="crc1j1oau"/><path class="e3vj2tb_k"/></g>`,
		"fallback": "nodo:dividend",
	});
}

export default Component;
