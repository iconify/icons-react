import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mkb506jpn.css';
import '../../css/z/zr0_edbrd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mkb506jpn"/><path class="zr0_edbrd"/></g>`,
		"fallback": "nodo:scythe",
	});
}

export default Component;
