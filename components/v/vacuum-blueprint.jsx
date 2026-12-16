import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/q/qopotbb1b.css';
import '../../css/u/u2x_09bot.css';
import '../../css/y/y725v-fit.css';
import '../../css/b/b27rq9s_c.css';
import '../../css/w/w23sk1bah.css';
import '../../css/y/y5bm0pzqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="qopotbb1b wm-deco"/><path class="u2x_09bot wm-deco"/><path class="wm-k y725v-fit"/><circle class="b27rq9s_c wm-k"/><circle class="w23sk1bah wm-k"/><path class="wm-a y5bm0pzqv"/></g>`,
		"fallback": "withicons:vacuum-blueprint",
	});
}

export default Component;
