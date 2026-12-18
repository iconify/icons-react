import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvbnkg3py.css';
import '../../css/z/zrd_t2btl.css';
import '../../css/a/awb-metkv.css';
import '../../css/r/rz10nfu9s.css';
import '../../css/o/onh3xi2wl.css';
import '../../css/i/iplcc_bhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jvbnkg3py"/><path class="zrd_t2btl"/><path class="awb-metkv"/><path class="rz10nfu9s"/><path class="onh3xi2wl"/><path class="iplcc_bhl"/></g>`,
		"fallback": "biskit:basket-add",
	});
}

export default Component;
