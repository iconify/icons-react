import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/e4huvq9ck.css';
import '../../css/x/x5y6yyamt.css';
import '../../css/a/ah935ssfl.css';
import '../../css/g/gnvj6acje.css';
import '../../css/i/iqryijb1w.css';
import '../../css/n/nj5_1jday.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="e4huvq9ck"/><path class="x5y6yyamt"/><path class="ah935ssfl"/></g><path class="gnvj6acje"/><path class="iqryijb1w"/><path class="nj5_1jday"/></g>`,
		"fallback": "fmicon:flash-slash-duotone",
	});
}

export default Component;
