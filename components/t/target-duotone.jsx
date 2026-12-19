import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/w/w97q4_tgk.css';
import '../../css/y/y_l2wyb_w.css';
import '../../css/h/hplwf0ofs.css';
import '../../css/d/dtokaqfhl.css';
import '../../css/d/det241qwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dlkt7j5jj"/><path class="w97q4_tgk"/><path class="y_l2wyb_w"/></g><path class="hplwf0ofs"/><path class="dtokaqfhl"/><path class="det241qwk"/></g>`,
		"fallback": "fmicon:target-duotone",
	});
}

export default Component;
