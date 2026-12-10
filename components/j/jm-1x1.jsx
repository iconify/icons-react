import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/i231l3b7a.css';
import '../../css/u/u4mnntbve.css';
import '../../css/j/j_4m4bbub.css';
import '../../css/e/eayk_txww.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="i231l3b7a"/><path class="u4mnntbve"/><path class="j_4m4bbub"/><path class="eayk_txww"/></g>`,
		"fallback": "flag:jm-1x1",
	});
}

export default Component;
