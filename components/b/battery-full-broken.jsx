import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/l/lkk71nbkj.css';
import '../../css/q/qsw15t60s.css';
import '../../css/e/e40oh9byn.css';
import '../../css/q/q8wta4_0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="lkk71nbkj"/><path class="qsw15t60s"/><path class="e40oh9byn"/><path class="q8wta4_0b"/></g>`,
		"fallback": "fmicon:battery-full-broken",
	});
}

export default Component;
