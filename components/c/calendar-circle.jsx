import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/y/ywtcg8v8a.css';
import '../../css/d/d6llcrbuh.css';
import '../../css/u/uew5wl6xy.css';
import '../../css/e/e0e2ttw1p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ey-iqibqg"/><path class="ywtcg8v8a"/><path class="d6llcrbuh"/><path class="uew5wl6xy"/><path class="e0e2ttw1p"/></g>`,
		"fallback": "fmicon:calendar-circle",
	});
}

export default Component;
