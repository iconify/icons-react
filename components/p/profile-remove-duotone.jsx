import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hv94wbb5d.css';
import '../../css/j/j2nkc5s_w.css';
import '../../css/d/d6b1y1bfx.css';
import '../../css/p/prhi3q8xh.css';
import '../../css/k/kzkm03bac.css';
import '../../css/l/lj3u-98aj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hv94wbb5d"/><path class="j2nkc5s_w"/><path class="d6b1y1bfx"/></g><path class="prhi3q8xh"/><path class="kzkm03bac"/><path class="lj3u-98aj"/></g>`,
		"fallback": "fmicon:profile-remove-duotone",
	});
}

export default Component;
