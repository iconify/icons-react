import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wwq_0sbkk.css';
import '../../css/z/zxm1f-byf.css';
import '../../css/f/f9kn23q_i.css';
import '../../css/u/uuy827u2a.css';
import '../../css/x/x_4pkxj1i.css';
import '../../css/g/ggs00rbhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wwq_0sbkk"/><path class="zxm1f-byf"/><path class="f9kn23q_i"/><path class="uuy827u2a"/><path class="x_4pkxj1i"/><path class="ggs00rbhg"/></g>`,
		"fallback": "kineticons:wind-duotone",
	});
}

export default Component;
