import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/w/wnn89cctg.css';
import '../../css/j/jvw1wmbgx.css';
import '../../css/v/v-zm038lc.css';
import '../../css/o/o-jk43n-d.css';
import '../../css/v/v92x7pbji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="wnn89cctg"/><path class="jvw1wmbgx"/><path class="v-zm038lc"/><path class="o-jk43n-d"/><path class="v92x7pbji"/></g></g>`,
		"fallback": "fmicon:archive-money-twotone",
	});
}

export default Component;
