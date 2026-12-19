import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hhsi9wbfa.css';
import '../../css/g/gkqkqebvy.css';
import '../../css/r/rtehg9b0m.css';
import '../../css/f/fcz3-wtnx.css';
import '../../css/n/n58n34s3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="hhsi9wbfa"/><path class="gkqkqebvy"/><path class="rtehg9b0m"/><path class="fcz3-wtnx"/><path class="n58n34s3r"/></g>`,
		"fallback": "fmicon:scanner-broken",
	});
}

export default Component;
