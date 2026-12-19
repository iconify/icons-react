import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ulbwtyt-s.css';
import '../../css/f/fhr_90i3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ulbwtyt-s"/><path class="fhr_90i3h"/></g>`,
		"fallback": "fmicon:direct-normal-broken",
	});
}

export default Component;
