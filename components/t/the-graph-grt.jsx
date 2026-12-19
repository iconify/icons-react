import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/r5ccaov6p.css';
import '../../css/p/pymj5kb1p.css';
import '../../css/j/jrai67aqg.css';
import '../../css/p/pq964u23a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="r5ccaov6p"/><path class="pymj5kb1p"/><path class="jrai67aqg"/><path class="pq964u23a"/></g>`,
		"fallback": "fmicon:the-graph-grt",
	});
}

export default Component;
