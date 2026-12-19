import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k50witevk.css';
import '../../css/q/q9_m3jb2i.css';
import '../../css/o/o1-anbv4i.css';
import '../../css/v/v-2svxfsz.css';
import '../../css/b/boxwgqbzm.css';
import '../../css/t/tbgjqzbbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k50witevk"/><path class="q9_m3jb2i"/><path class="o1-anbv4i"/></g><path class="v-2svxfsz"/><path class="boxwgqbzm"/><path class="tbgjqzbbm"/></g>`,
		"fallback": "fmicon:battery-empty-2-duotone",
	});
}

export default Component;
