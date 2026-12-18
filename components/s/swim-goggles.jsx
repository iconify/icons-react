import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ylb4mk8ez.css';
import '../../css/d/dgd2c_bpu.css';
import '../../css/v/vazbq_i7t.css';
import '../../css/t/th-70bcor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ylb4mk8ez"/><rect class="dgd2c_bpu"/><path class="vazbq_i7t"/><path class="th-70bcor"/></g>`,
		"fallback": "nodo:swim-goggles",
	});
}

export default Component;
