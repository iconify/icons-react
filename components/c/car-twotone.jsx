import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_354zbbx.css';
import '../../css/n/nhb7rnbrz.css';
import '../../css/n/nr4gk4wap.css';
import '../../css/u/udgfmcczt.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/unijyuukw.css';
import '../../css/w/wlqkvkbac.css';
import '../../css/o/obqg04kpt.css';
import '../../css/q/q5-8wgbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h_354zbbx"/><path class="nhb7rnbrz"/><path class="nr4gk4wap"/><path class="udgfmcczt"/><g class="n52mgrb1s"><path class="unijyuukw"/><path class="wlqkvkbac"/></g><path class="obqg04kpt"/><path class="q5-8wgbdy"/></g>`,
		"fallback": "fmicon:car-twotone",
	});
}

export default Component;
