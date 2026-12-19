import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vkn1cabpu.css';
import '../../css/k/k4-wqvb9d.css';
import '../../css/p/pf1ju31_j.css';
import '../../css/j/j7s-kab-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vkn1cabpu"/><path class="k4-wqvb9d"/><path class="pf1ju31_j"/><path class="j7s-kab-t"/></g>`,
		"fallback": "fmicon:document-filter-twotone",
	});
}

export default Component;
