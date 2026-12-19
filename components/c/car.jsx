import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_354zbbx.css';
import '../../css/n/nhb7rnbrz.css';
import '../../css/n/nr4gk4wap.css';
import '../../css/u/udgfmcczt.css';
import '../../css/u/unijyuukw.css';
import '../../css/w/wlqkvkbac.css';
import '../../css/c/cdq5m-vnv.css';
import '../../css/b/byjprpa1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h_354zbbx"/><path class="nhb7rnbrz"/><path class="nr4gk4wap"/><path class="udgfmcczt"/><path class="unijyuukw"/><path class="wlqkvkbac"/><path class="cdq5m-vnv"/><path class="byjprpa1c"/></g>`,
		"fallback": "fmicon:car",
	});
}

export default Component;
