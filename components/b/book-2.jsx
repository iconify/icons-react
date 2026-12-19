import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n9mzm9qhh.css';
import '../../css/o/oj7uxbvhy.css';
import '../../css/c/c9mhkx8bg.css';
import '../../css/o/ojvu33bfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n9mzm9qhh"/><path class="oj7uxbvhy"/><path class="c9mhkx8bg"/><path class="ojvu33bfb"/></g>`,
		"fallback": "fmicon:book-2",
	});
}

export default Component;
