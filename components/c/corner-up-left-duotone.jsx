import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/atwyfkbcw.css';
import '../../css/l/lntmlsbgf.css';
import '../../css/u/u_yk9hb_v.css';
import '../../css/j/j6tc-lboc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="atwyfkbcw"/><path class="lntmlsbgf"/><path class="u_yk9hb_v"/><path class="j6tc-lboc"/></g>`,
		"fallback": "kineticons:corner-up-left-duotone",
	});
}

export default Component;
