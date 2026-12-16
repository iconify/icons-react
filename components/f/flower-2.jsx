import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/lmsszbb-i.css';
import '../../css/o/oia1kdb3n.css';
import '../../css/c/chltz_7-o.css';
import '../../css/c/cggimfbdd.css';
import '../../css/w/wdd6pt0zt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="lmsszbb-i wm-shadow"/><path class="oia1kdb3n wm-shadow"/><path class="chltz_7-o"/><path class="cggimfbdd"/><path class="wdd6pt0zt"/></g>`,
		"fallback": "withicons-brutal:flower-2",
	});
}

export default Component;
