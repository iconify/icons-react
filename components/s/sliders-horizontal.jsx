import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gfr1rm-db.css';
import '../../css/u/utt58obli.css';
import '../../css/n/nypj46lqq.css';
import '../../css/y/y5l7t0b3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="gfr1rm-db wm-shadow"/><path class="utt58obli wm-shadow"/><path class="nypj46lqq"/><path class="y5l7t0b3v"/></g>`,
		"fallback": "withicons-brutal:sliders-horizontal",
	});
}

export default Component;
