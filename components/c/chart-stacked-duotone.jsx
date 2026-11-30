import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/i/ix_4okhwy.css';
import '../../css/k/kh7cc_8yw.css';
import '../../css/v/vajax-0mf.css';
import '../../css/m/mbmr6rovb.css';
import '../../css/i/idiyalb8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ix_4okhwy"/><path class="kh7cc_8yw"/><path class="vajax-0mf"/><path class="mbmr6rovb"/><path class="idiyalb8h"/></g>`,
		"fallback": "kineticons:chart-stacked-duotone",
	});
}

export default Component;
