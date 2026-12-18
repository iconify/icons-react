import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ucd5nr6yu.css';
import '../../css/x/xvzbg0bws.css';
import '../../css/e/exdbk4uyi.css';
import '../../css/d/dmtlhqthy.css';
import '../../css/b/bm2q5cchj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ucd5nr6yu"/><path class="xvzbg0bws"/><path class="exdbk4uyi"/><path class="dmtlhqthy"/><path class="bm2q5cchj"/></g>`,
		"fallback": "biskit:align-horizontally",
	});
}

export default Component;
