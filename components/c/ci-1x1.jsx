import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/j6nfb4bmx.css';
import '../../css/m/mqcgobmpb.css';
import '../../css/b/bwcyzdb2t.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="j6nfb4bmx"/><path class="mqcgobmpb"/><path class="bwcyzdb2t"/></g>`,
		"fallback": "flag:ci-1x1",
	});
}

export default Component;
