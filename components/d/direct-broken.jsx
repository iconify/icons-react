import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ulbwtyt-s.css';
import '../../css/f/fhr_90i3h.css';
import '../../css/w/wkfeleoip.css';
import '../../css/j/jufddjz8r.css';
import '../../css/d/dw-ts3b7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ulbwtyt-s"/><path class="fhr_90i3h"/><path class="wkfeleoip"/><path class="jufddjz8r"/><path class="dw-ts3b7u"/></g>`,
		"fallback": "fmicon:direct-broken",
	});
}

export default Component;
