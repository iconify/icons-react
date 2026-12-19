import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c_djbpbll.css';
import '../../css/m/m2hrf524x.css';
import '../../css/w/wwlaqcchi.css';
import '../../css/i/ic-c8ojyl.css';
import '../../css/b/b8abf2bmk.css';
import '../../css/h/h_5klbtcz.css';
import '../../css/l/lo-rd207v.css';
import '../../css/i/iyg9-zt-v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c_djbpbll"/><path class="m2hrf524x"/><path class="wwlaqcchi"/><path class="ic-c8ojyl"/><path class="b8abf2bmk"/><path class="h_5klbtcz"/><path class="lo-rd207v"/><path class="iyg9-zt-v"/></g>`,
		"fallback": "fmicon:pen-tool-outline",
	});
}

export default Component;
