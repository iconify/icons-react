import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/f/f0hpg74gs.css';
import '../../css/g/gvvkb8irv.css';
import '../../css/a/acuqt8_ke.css';
import '../../css/w/wxxm4mbvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="f0hpg74gs"/><path class="gvvkb8irv"/><path class="acuqt8_ke"/><path class="wxxm4mbvs"/></g>`,
		"fallback": "fmicon:battery-disable-broken",
	});
}

export default Component;
