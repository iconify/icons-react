import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ua7-vkbda.css';
import '../../css/s/s8-s61bjk.css';
import '../../css/c/ci8klcwht.css';
import '../../css/n/nr2jjs_0n.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/e/eaoya00dz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ua7-vkbda"/><path class="s8-s61bjk"/><path class="ci8klcwht"/><path class="nr2jjs_0n"/><path class="sxs-rfblv"/><path class="eaoya00dz"/></g>`,
		"fallback": "kineticons:droplet-off-duotone",
	});
}

export default Component;
