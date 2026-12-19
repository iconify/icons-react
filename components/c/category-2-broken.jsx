import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/u0jsczbdg.css';
import '../../css/y/y6z9hfeyo.css';
import '../../css/x/x0lpu-blb.css';
import '../../css/e/eu8gjlb8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="u0jsczbdg"/><path class="y6z9hfeyo"/><path class="x0lpu-blb"/><path class="eu8gjlb8t"/></g>`,
		"fallback": "fmicon:category-2-broken",
	});
}

export default Component;
