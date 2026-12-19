import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w7t2dwefk.css';
import '../../css/a/alq0p-rsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="w7t2dwefk"/><path class="alq0p-rsr"/></g>`,
		"fallback": "fmicon:messages-3-broken",
	});
}

export default Component;
