import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/s/s7qv08r6f.css';
import '../../css/t/thv91bcba.css';
import '../../css/s/s3bcqeb6f.css';
import '../../css/u/ut68i87ha.css';
import '../../css/a/aqhq7506q.css';
import '../../css/r/r9wg6cbif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGRZNuvcjX" x1="10.25" x2="14.25" y1="4" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="s7qv08r6f wm-k"/><path class="thv91bcba wm-deco"/><path fill="url(#SVGRZNuvcjX)" class="s3bcqeb6f wm-k"/><path class="ut68i87ha wm-shadow"/><path class="aqhq7506q wm-shine"/><path class="r9wg6cbif wm-shine"/></g>`,
		"fallback": "withicons-valentine:a-arrow-down",
	});
}

export default Component;
