import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtum2dbvw.css';
import '../../css/z/zaw3utqzg.css';
import '../../css/q/qffnd510k.css';
import '../../css/x/xyr_tmbbr.css';
import '../../css/m/mc3_lppyc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rtum2dbvw"/><rect class="zaw3utqzg"/><path class="qffnd510k"/><circle class="xyr_tmbbr"/><circle class="mc3_lppyc"/></g>`,
		"fallback": "nodo:oscilloscope",
	});
}

export default Component;
