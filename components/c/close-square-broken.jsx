import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e93yn946i.css';
import '../../css/v/vuq7isbbf.css';
import '../../css/p/p4dnzpbmh.css';
import '../../css/a/ama8mzbrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e93yn946i"/><path class="vuq7isbbf"/><path class="p4dnzpbmh"/><path class="ama8mzbrv"/></g>`,
		"fallback": "fmicon:close-square-broken",
	});
}

export default Component;
