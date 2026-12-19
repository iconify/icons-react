import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/o696iug5m.css';
import '../../css/b/bmdyf1b7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="o696iug5m"/><path class="bmdyf1b7l"/></g>`,
		"fallback": "fmicon:messenger",
	});
}

export default Component;
