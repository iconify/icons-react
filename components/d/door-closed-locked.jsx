import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nvzppsddz.css';
import '../../css/l/le70xybxq.css';
import '../../css/h/hj58pf7or.css';
import '../../css/w/w86mmpmor.css';
import '../../css/n/ntr6nk9rl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nvzppsddz"/><path class="le70xybxq"/><path class="hj58pf7or"/><path class="w86mmpmor"/><path class="ntr6nk9rl"/></g>`,
		"fallback": "kineticons:door-closed-locked",
	});
}

export default Component;
