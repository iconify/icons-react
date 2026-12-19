import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ulp4hih9s.css';
import '../../css/w/wxjc23zef.css';
import '../../css/n/nkrnsby2v.css';
import '../../css/w/we0auwbee.css';
import '../../css/n/no60orxcr.css';
import '../../css/d/dgwn6obrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ulp4hih9s"/><path class="wxjc23zef"/><path class="nkrnsby2v"/><path class="we0auwbee"/><path class="no60orxcr"/><path class="dgwn6obrr"/></g>`,
		"fallback": "fmicon:ui8-bulk",
	});
}

export default Component;
