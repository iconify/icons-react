import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgj-2cc9w.css';
import '../../css/r/r5ada7bgc.css';
import '../../css/l/lnqk7fb0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kgj-2cc9w"/><path class="kgj-2cc9w"/><path class="r5ada7bgc"/><path class="lnqk7fb0y"/></g>`,
		"fallback": "kineticons:receipt-russian-ruble-duotone",
	});
}

export default Component;
