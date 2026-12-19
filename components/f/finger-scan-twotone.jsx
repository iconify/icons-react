import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/e/erae3eh7p.css';
import '../../css/x/x4e0f3b4m.css';
import '../../css/m/m1jvbd4dm.css';
import '../../css/r/robp5cbjm.css';
import '../../css/c/c8ufsubmu.css';
import '../../css/x/xt0_9rqoa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="erae3eh7p"/><path class="x4e0f3b4m"/><path class="m1jvbd4dm"/><path class="robp5cbjm"/><path class="c8ufsubmu"/><path class="xt0_9rqoa"/></g>`,
		"fallback": "fmicon:finger-scan-twotone",
	});
}

export default Component;
