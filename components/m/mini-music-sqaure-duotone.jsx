import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kx6q04gto.css';
import '../../css/k/kcfqn9b-u.css';
import '../../css/x/xeud8qb7v.css';
import '../../css/a/a0_c8-bgf.css';
import '../../css/c/ceb3e5ban.css';
import '../../css/y/yg_bzpbps.css';
import '../../css/v/vz1lm1bay.css';
import '../../css/l/lexhw2i7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kx6q04gto"/><path class="kcfqn9b-u"/><path class="xeud8qb7v"/></g><path class="a0_c8-bgf"/><path class="ceb3e5ban"/><path class="yg_bzpbps"/><path class="vz1lm1bay"/><path class="lexhw2i7b"/></g>`,
		"fallback": "fmicon:mini-music-sqaure-duotone",
	});
}

export default Component;
