import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cttirnckw.css';
import '../../css/g/gmh9nibeg.css';
import '../../css/e/e9cclccxl.css';
import '../../css/s/sahnepblt.css';
import '../../css/g/gak_websu.css';
import '../../css/w/whyayokfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="cttirnckw wm-shadow"/><path class="gmh9nibeg wm-shadow"/><path class="e9cclccxl"/><path class="sahnepblt"/><path class="gak_websu"/><path class="whyayokfr wm-s"/></g>`,
		"fallback": "withicons-brutal:copy-plus",
	});
}

export default Component;
