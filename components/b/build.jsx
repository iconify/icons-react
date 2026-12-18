import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ky0ba6bpm.css';
import '../../css/l/lnyymukzi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ky0ba6bpm"/><line x1="12.09" x2="4.5" y1="10.41" y2="18"/><rect class="lnyymukzi"/></g>`,
		"fallback": "nodo:build",
	});
}

export default Component;
