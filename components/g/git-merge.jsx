import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/f/fr5u2nylf.css';
import '../../css/y/ynck5_7yv.css';
import '../../css/z/zi6gzhmry.css';
import '../../css/z/zdx7mm1bg.css';
import '../../css/o/o8onwkbdw.css';
import '../../css/i/ii2u77dgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="fr5u2nylf wm-shadow"/><path class="wm-shadow ynck5_7yv"/><path class="zi6gzhmry"/><path class="zdx7mm1bg"/><path class="o8onwkbdw"/><path class="ii2u77dgg"/></g>`,
		"fallback": "withicons-brutal:git-merge",
	});
}

export default Component;
