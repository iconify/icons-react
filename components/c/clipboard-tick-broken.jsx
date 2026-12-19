import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q9ehcrb4a.css';
import '../../css/h/huwe_xv9z.css';
import '../../css/v/v649s1a0b.css';
import '../../css/z/z7hlbbmfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q9ehcrb4a"/><path class="huwe_xv9z"/><path class="v649s1a0b"/><path class="z7hlbbmfa"/></g>`,
		"fallback": "fmicon:clipboard-tick-broken",
	});
}

export default Component;
