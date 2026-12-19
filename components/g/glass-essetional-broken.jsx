import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/un1qn-u-v.css';
import '../../css/m/m41ivi4zj.css';
import '../../css/x/xxdacgbug.css';
import '../../css/q/qili_nbjg.css';
import '../../css/d/d2ct2m38i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="un1qn-u-v"/><path class="m41ivi4zj"/><path class="xxdacgbug"/><path class="qili_nbjg"/><path class="d2ct2m38i"/></g>`,
		"fallback": "fmicon:glass-essetional-broken",
	});
}

export default Component;
