import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/btzxpjbol.css';
import '../../css/h/hvo40shqf.css';
import '../../css/p/pq58c52kb.css';
import '../../css/p/piux67b6y.css';
import '../../css/q/qjfr2-nss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="btzxpjbol wm-shadow"/><path class="hvo40shqf wm-shadow"/><path class="pq58c52kb"/><path class="piux67b6y"/><path class="qjfr2-nss"/></g>`,
		"fallback": "withicons-brutal:hand-sanitizer",
	});
}

export default Component;
