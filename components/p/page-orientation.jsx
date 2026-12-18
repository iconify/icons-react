import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r_vaeubxr.css';
import '../../css/c/ce3_ubbwz.css';
import '../../css/g/g59vm0bef.css';
import '../../css/a/atalg1b0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r_vaeubxr"/><rect class="ce3_ubbwz"/><path class="g59vm0bef"/><path class="atalg1b0q"/></g>`,
		"fallback": "nodo:page-orientation",
	});
}

export default Component;
