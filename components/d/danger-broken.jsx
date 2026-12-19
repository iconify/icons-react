import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/deskhybps.css';
import '../../css/j/j88cwfr8c.css';
import '../../css/r/r7yeg6bug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="deskhybps"/><path class="j88cwfr8c"/><path class="r7yeg6bug"/></g>`,
		"fallback": "fmicon:danger-broken",
	});
}

export default Component;
