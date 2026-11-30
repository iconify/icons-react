import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/cdn0gp6qt.css';
import '../../css/e/erekrcbav.css';
import '../../css/u/un_w6la4t.css';
import '../../css/d/deeacio6h.css';
import '../../css/g/gfg-7fb_y.css';
import '../../css/j/jwzig4u2t.css';
import '../../css/k/kuhq02b9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="cdn0gp6qt"/><path class="erekrcbav"/><path class="un_w6la4t"/><path class="deeacio6h"/><path class="gfg-7fb_y"/><path class="jwzig4u2t"/><path class="kuhq02b9z"/></g>`,
		"fallback": "kineticons:truck-electric-duotone",
	});
}

export default Component;
