import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wjht0sbqi.css';
import '../../css/q/q7itf0b-c.css';
import '../../css/q/q5_3b4dzk.css';
import '../../css/c/cn3jfg8bs.css';
import '../../css/d/dnkxjgcjz.css';
import '../../css/k/kp8wq3b8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wjht0sbqi"/><path class="q7itf0b-c"/><path class="q5_3b4dzk"/><path class="cn3jfg8bs"/><path class="dnkxjgcjz"/><path class="kp8wq3b8t"/></g>`,
		"fallback": "kineticons:speech-duotone",
	});
}

export default Component;
