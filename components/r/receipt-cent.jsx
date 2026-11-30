import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w_jkatblo.css';
import '../../css/k/ks898cm1q.css';
import '../../css/k/kgj-2cc9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w_jkatblo"/><path class="ks898cm1q"/><path class="kgj-2cc9w"/></g>`,
		"fallback": "kineticons:receipt-cent",
	});
}

export default Component;
