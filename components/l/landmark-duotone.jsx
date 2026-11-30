import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/k/kcy304b4o.css';
import '../../css/b/bsez9lrym.css';
import '../../css/b/bdnkkhfxg.css';
import '../../css/f/fw46tgw5t.css';
import '../../css/e/e4mo_8b_s.css';
import '../../css/v/v10u1bbbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="kcy304b4o"/><path class="bsez9lrym"/><path class="bdnkkhfxg"/><path class="fw46tgw5t"/><path class="e4mo_8b_s"/><path class="v10u1bbbc"/></g>`,
		"fallback": "kineticons:landmark-duotone",
	});
}

export default Component;
