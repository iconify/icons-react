import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qzlrgiuql.css';
import '../../css/e/ebtv3obru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qzlrgiuql"/><path class="ebtv3obru"/></g>`,
		"fallback": "fmicon:decred-dcr-broken",
	});
}

export default Component;
