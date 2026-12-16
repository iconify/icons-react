import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yxw9xejyp.css';
import '../../css/x/xulazmbxr.css';
import '../../css/f/f5lh-cccs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wm-k yxw9xejyp"/><path class="wm-k xulazmbxr"/><path class="f5lh-cccs wm-a"/></g>`,
		"fallback": "withicons:signal-zero-duo",
	});
}

export default Component;
