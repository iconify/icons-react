import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/r/rbrbmobkz.css';
import '../../css/e/e4mo_8b_s.css';
import '../../css/t/tv4fe4zzl.css';
import '../../css/g/g0hyizb8x.css';
import '../../css/i/ilpzqptyd.css';
import '../../css/k/kuahnybwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="rbrbmobkz"/><path class="e4mo_8b_s"/><path class="tv4fe4zzl"/><path class="g0hyizb8x"/><path class="ilpzqptyd"/><path class="kuahnybwq"/></g>`,
		"fallback": "kineticons:microscope-duotone",
	});
}

export default Component;
