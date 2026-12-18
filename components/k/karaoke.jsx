import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lrg-mwbpo.css';
import '../../css/y/y_qyq928u.css';
import '../../css/j/jwuh3semc.css';
import '../../css/f/fm-6ueb9m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="lrg-mwbpo"/><path class="y_qyq928u"/><circle class="jwuh3semc"/><path class="fm-6ueb9m"/></g>`,
		"fallback": "nodo:karaoke",
	});
}

export default Component;
