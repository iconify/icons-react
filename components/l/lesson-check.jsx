import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ks-nycc4y.css';
import '../../css/k/kzd9hi32j.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ks-nycc4y"/><path class="kzd9hi32j"/><line x1="3" x2="11" y1="20.5" y2="20.5"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:lesson-check",
	});
}

export default Component;
