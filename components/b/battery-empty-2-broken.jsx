import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h9gpc3too.css';
import '../../css/y/ywa1l_bxk.css';
import '../../css/w/wd-euub-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h9gpc3too"/><path class="ywa1l_bxk"/><path class="wd-euub-d"/></g>`,
		"fallback": "fmicon:battery-empty-2-broken",
	});
}

export default Component;
