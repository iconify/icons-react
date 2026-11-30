import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kpnxkmbmy.css';
import '../../css/g/g4t0e3bjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kpnxkmbmy"/><path class="g4t0e3bjr"/></g>`,
		"fallback": "kineticons:russian-ruble",
	});
}

export default Component;
