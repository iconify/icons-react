import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/swhxccbhb.css';
import '../../css/w/wi5fx_brh.css';
import '../../css/c/cd1z8-b3i.css';
import '../../css/t/tocm8-b6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="swhxccbhb"/><path class="wi5fx_brh"/><path class="cd1z8-b3i"/><path class="tocm8-b6b"/></g>`,
		"fallback": "fmicon:emoji-normal-broken",
	});
}

export default Component;
