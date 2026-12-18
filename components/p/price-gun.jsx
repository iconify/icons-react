import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jfrbwwb6r.css';
import '../../css/w/wg-o4br_o.css';
import '../../css/o/ootrn0udf.css';
import '../../css/q/qc05g1awl.css';
import '../../css/t/tdo006bnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jfrbwwb6r"/><circle class="wg-o4br_o"/><circle class="ootrn0udf"/><path class="qc05g1awl"/><path class="tdo006bnm"/></g>`,
		"fallback": "nodo:price-gun",
	});
}

export default Component;
