import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a3lm-_beo.css';
import '../../css/g/ginza3b0e.css';
import '../../css/c/cy_dd0buk.css';
import '../../css/p/p_bze8h1a.css';
import '../../css/a/aqdbg2upz.css';
import '../../css/y/yb4p9u20h.css';
import '../../css/e/edwmq70we.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a3lm-_beo"/><path class="ginza3b0e"/><path class="cy_dd0buk"/><path class="p_bze8h1a"/><path class="aqdbg2upz"/><path class="yb4p9u20h"/><path class="edwmq70we"/></g>`,
		"fallback": "fmicon:watch-status-broken",
	});
}

export default Component;
