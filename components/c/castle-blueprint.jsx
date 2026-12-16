import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/uuuyi9bms.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/l/lchzh2b3u.css';
import '../../css/k/k6u_0bc_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="uuuyi9bms wm-deco"/><path class="o7-ag87sb wm-deco"/><path class="lchzh2b3u"/><path class="k6u_0bc_m"/></g>`,
		"fallback": "withicons:castle-blueprint",
	});
}

export default Component;
