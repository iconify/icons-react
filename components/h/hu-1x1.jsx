import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/d/de5y7ab3j.css';
import '../../css/i/ispwkh48q.css';
import '../../css/b/bfnqiei4r.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="de5y7ab3j"/><path class="ispwkh48q"/><path class="bfnqiei4r"/></g>`,
		"fallback": "flag:hu-1x1",
	});
}

export default Component;
