import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uax9tkife.css';
import '../../css/b/baena38ys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="uax9tkife"/><path class="baena38ys"/></g>`,
		"fallback": "fmicon:arrow-up-broken",
	});
}

export default Component;
