import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o6e780ggi.css';
import '../../css/i/iev1-dbby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o6e780ggi"/><path class="iev1-dbby"/></g>`,
		"fallback": "nodo:boxing-glove",
	});
}

export default Component;
