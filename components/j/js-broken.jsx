import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/dfukdpbpw.css';
import '../../css/u/ul7pxmdmc.css';
import '../../css/r/r_pm25b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="dfukdpbpw"/><path class="ul7pxmdmc"/><path class="r_pm25b0m"/></g>`,
		"fallback": "fmicon:js-broken",
	});
}

export default Component;
