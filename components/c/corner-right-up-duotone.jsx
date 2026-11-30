import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/liujpk29w.css';
import '../../css/k/k4cb58mlp.css';
import '../../css/o/oyv9psaww.css';
import '../../css/h/hy_n8u58q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="liujpk29w"/><path class="k4cb58mlp"/><path class="oyv9psaww"/><path class="hy_n8u58q"/></g>`,
		"fallback": "kineticons:corner-right-up-duotone",
	});
}

export default Component;
