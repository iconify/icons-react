import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dn6qiug1s.css';
import '../../css/m/muj2tpaxx.css';
import '../../css/k/kqlroyken.css';
import '../../css/p/p1ze6bcli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dn6qiug1s"/><path class="muj2tpaxx"/><path class="kqlroyken"/><path class="p1ze6bcli"/></g>`,
		"fallback": "iconaut:smartphone-lock",
	});
}

export default Component;
