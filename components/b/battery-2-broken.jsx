import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/l/lkk71nbkj.css';
import '../../css/q/qsw15t60s.css';
import '../../css/m/m60x2yn2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="lkk71nbkj"/><path class="qsw15t60s"/><path class="m60x2yn2a"/></g>`,
		"fallback": "fmicon:battery-2-broken",
	});
}

export default Component;
