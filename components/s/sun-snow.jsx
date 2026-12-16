import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/m4eu-6fkr.css';
import '../../css/r/rnk1-gbts.css';
import '../../css/a/a4s-mof0t.css';
import '../../css/w/wrs5gzzug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="m4eu-6fkr wm-shadow"/><path class="rnk1-gbts wm-shadow"/><path class="a4s-mof0t"/><path class="wrs5gzzug"/></g>`,
		"fallback": "withicons-brutal:sun-snow",
	});
}

export default Component;
