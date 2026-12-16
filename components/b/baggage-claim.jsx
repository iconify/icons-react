import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/p/p4o5d3b7b.css';
import '../../css/w/w2i-5sb7i.css';
import '../../css/a/ahgvsli-c.css';
import '../../css/w/wtzxdq1gu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="p4o5d3b7b wm-k"/><path class="w2i-5sb7i wm-a"/><path class="ahgvsli-c"/><path class="wtzxdq1gu"/></g>`,
		"fallback": "withicons-bauhaus:baggage-claim",
	});
}

export default Component;
