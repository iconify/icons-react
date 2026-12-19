import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/fnehddc4q.css';
import '../../css/c/c6qwrwbbw.css';
import '../../css/g/gt-clybqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="fnehddc4q"/><path class="c6qwrwbbw"/><path class="gt-clybqh"/></g>`,
		"fallback": "fmicon:setting-2-broken",
	});
}

export default Component;
