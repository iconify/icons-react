import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvbnkg3py.css';
import '../../css/z/zrd_t2btl.css';
import '../../css/a/awb-metkv.css';
import '../../css/r/rz10nfu9s.css';
import '../../css/h/hiuz3hbwq.css';
import '../../css/g/g36bwjaep.css';
import '../../css/q/qb-so_1bg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jvbnkg3py"/><path class="zrd_t2btl"/><path class="awb-metkv"/><path class="rz10nfu9s"/><path class="hiuz3hbwq"/><path class="g36bwjaep"/><path class="qb-so_1bg"/></g>`,
		"fallback": "biskit:basket",
	});
}

export default Component;
