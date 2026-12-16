import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/m/mximvxb7f.css';
import '../../css/h/h4xd-o_qh.css';
import '../../css/v/vzrehs4ha.css';
import '../../css/p/p6q7mwbzd.css';
import '../../css/d/d_jst5muv.css';
import '../../css/n/n-_qhbbnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="mximvxb7f wm-deco"/><path class="h4xd-o_qh wm-deco"/><path class="vzrehs4ha wm-deco"/><path class="p6q7mwbzd wm-k"/><path class="d_jst5muv wm-a"/><path class="n-_qhbbnz wm-k"/></g>`,
		"fallback": "withicons:snail-blueprint",
	});
}

export default Component;
