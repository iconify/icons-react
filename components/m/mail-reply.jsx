import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u31k43wmz.css';
import '../../css/p/pvm9ex_jv.css';
import '../../css/p/pxfrb7b0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u31k43wmz"/><path class="pvm9ex_jv"/><path class="pxfrb7b0z"/></g>`,
		"fallback": "nodo:mail-reply",
	});
}

export default Component;
