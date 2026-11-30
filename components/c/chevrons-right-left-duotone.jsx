import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u41cjrb_g.css';
import '../../css/q/q44bdobpm.css';
import '../../css/z/zyf91tbbk.css';
import '../../css/z/z5_hwhnru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="u41cjrb_g"/><path class="q44bdobpm"/><path class="zyf91tbbk"/><path class="z5_hwhnru"/></g>`,
		"fallback": "kineticons:chevrons-right-left-duotone",
	});
}

export default Component;
