import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/i/iotvv5u4i.css';
import '../../css/h/hj58pf7or.css';
import '../../css/b/b9tm66b8x.css';
import '../../css/j/j0aancbcc.css';
import '../../css/n/ntr6nk9rl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="iotvv5u4i"/><path class="hj58pf7or"/><path class="b9tm66b8x"/><path class="j0aancbcc"/><path class="ntr6nk9rl"/></g>`,
		"fallback": "kineticons:wifi-lock-duotone",
	});
}

export default Component;
