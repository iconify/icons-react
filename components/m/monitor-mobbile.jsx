import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aqyus0oxr.css';
import '../../css/d/dwygg9bjh.css';
import '../../css/i/i-v2t7byy.css';
import '../../css/u/uqs6z4bda.css';
import '../../css/a/ark6tllbn.css';
import '../../css/x/xrvga6u7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aqyus0oxr"/><path class="dwygg9bjh"/><path class="i-v2t7byy"/><path class="uqs6z4bda"/><path class="ark6tllbn"/><path class="xrvga6u7n"/></g>`,
		"fallback": "fmicon:monitor-mobbile",
	});
}

export default Component;
