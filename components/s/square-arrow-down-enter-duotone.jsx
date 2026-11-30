import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/w/w6_tlja0w.css';
import '../../css/u/uu4q41bkv.css';
import '../../css/q/q8kbvlgcv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="w6_tlja0w"/><path class="uu4q41bkv"/><path class="q8kbvlgcv"/></g>`,
		"fallback": "kineticons:square-arrow-down-enter-duotone",
	});
}

export default Component;
