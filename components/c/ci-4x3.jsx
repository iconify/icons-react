import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xp2khwvbv.css';
import '../../css/y/yffit0brs.css';
import '../../css/c/cjzavvbav.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="xp2khwvbv"/><path class="yffit0brs"/><path class="cjzavvbav"/></g>`,
		"fallback": "flag:ci-4x3",
	});
}

export default Component;
