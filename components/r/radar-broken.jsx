import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vzvk28oim.css';
import '../../css/p/pxpli3bzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="vzvk28oim"/><path class="pxpli3bzc"/></g>`,
		"fallback": "fmicon:radar-broken",
	});
}

export default Component;
