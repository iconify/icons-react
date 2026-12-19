import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9j156bja.css';
import '../../css/k/kd6fwzeep.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/z/z5r515bkv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f9j156bja"/><path class="kd6fwzeep"/><path class="fedpg_vtg"/><path class="z5r515bkv"/></g>`,
		"fallback": "fmicon:textalign-center",
	});
}

export default Component;
