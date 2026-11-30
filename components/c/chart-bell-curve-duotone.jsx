import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w7ev3oimy.css';
import '../../css/x/xnxnc3u2a.css';
import '../../css/v/vajax-0mf.css';
import '../../css/b/br6ycmsgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w7ev3oimy"/><path class="xnxnc3u2a"/><path class="vajax-0mf"/><path class="br6ycmsgj"/></g>`,
		"fallback": "kineticons:chart-bell-curve-duotone",
	});
}

export default Component;
