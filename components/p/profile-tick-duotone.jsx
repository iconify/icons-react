import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hv94wbb5d.css';
import '../../css/j/j2nkc5s_w.css';
import '../../css/s/sc_5pdb1u.css';
import '../../css/g/gekibyc_u.css';
import '../../css/h/hifrn3yat.css';
import '../../css/l/lj3u-98aj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hv94wbb5d"/><path class="j2nkc5s_w"/><path class="sc_5pdb1u"/></g><path class="gekibyc_u"/><path class="hifrn3yat"/><path class="lj3u-98aj"/></g>`,
		"fallback": "fmicon:profile-tick-duotone",
	});
}

export default Component;
