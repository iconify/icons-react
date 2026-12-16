import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/snacj4ekc.css';
import '../../css/i/im51ix9ig.css';
import '../../css/r/rdlr19b7p.css';
import '../../css/p/pqa8ifbmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="snacj4ekc wm-shadow"/><path class="im51ix9ig wm-shadow"/><path class="rdlr19b7p"/><path class="pqa8ifbmh"/></g>`,
		"fallback": "withicons-brutal:face-mask",
	});
}

export default Component;
