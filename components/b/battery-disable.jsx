import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/x/xfyn5abtl.css';
import '../../css/h/h36tkybqn.css';
import '../../css/w/wxxm4mbvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ywa1l_bxk"/><path class="xfyn5abtl"/><path class="h36tkybqn"/><path class="wxxm4mbvs"/></g>`,
		"fallback": "fmicon:battery-disable",
	});
}

export default Component;
