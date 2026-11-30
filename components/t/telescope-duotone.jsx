import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/z/zvdxz8mse.css';
import '../../css/y/yx39wk4vv.css';
import '../../css/a/aw40ppbkl.css';
import '../../css/b/blw_bm59p.css';
import '../../css/w/wqluvdbef.css';
import '../../css/l/lqubw50or.css';
import '../../css/w/wkmt2ih6e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="zvdxz8mse"/><path class="yx39wk4vv"/><path class="aw40ppbkl"/><path class="blw_bm59p"/><path class="wqluvdbef"/><path class="lqubw50or"/><path class="wkmt2ih6e"/></g>`,
		"fallback": "kineticons:telescope-duotone",
	});
}

export default Component;
