import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/j2y74lb2x.css';
import '../../css/y/yra5g_n6o.css';
import '../../css/l/l3uhytb6s.css';
import '../../css/x/x06rtip5i.css';
import '../../css/f/f86q_5yiw.css';
import '../../css/e/ecxhesbwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="j2y74lb2x wm-deco"/><path class="wm-deco yra5g_n6o"/><path class="l3uhytb6s wm-deco"/><path class="wm-k x06rtip5i"/><path class="f86q_5yiw wm-s"/><path class="ecxhesbwt wm-k"/></g>`,
		"fallback": "withicons:user-round-plus-blueprint",
	});
}

export default Component;
