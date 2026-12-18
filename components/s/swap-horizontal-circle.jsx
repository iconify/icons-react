import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/z/zktuh2b4b.css';
import '../../css/l/ler7rlbgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><line x1="7.5" x2="16.5" y1="9.5" y2="9.5"/><path class="zktuh2b4b"/><line x1="16.5" x2="7.5" y1="14.5" y2="14.5"/><path class="ler7rlbgb"/></g>`,
		"fallback": "nodo:swap-horizontal-circle",
	});
}

export default Component;
