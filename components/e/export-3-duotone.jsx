import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/m/mphrb1b5h.css';
import '../../css/a/ajtetcxww.css';
import '../../css/e/e0dpxi4ck.css';
import '../../css/r/r-bm8lb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="mphrb1b5h"/></g><path class="ajtetcxww"/><path class="e0dpxi4ck"/><path class="r-bm8lb3v"/></g>`,
		"fallback": "fmicon:export-3-duotone",
	});
}

export default Component;
