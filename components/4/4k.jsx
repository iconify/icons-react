import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';
import '../../css/r/r3hzyoxov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gy28wzbkg"/><path class="r3hzyoxov"/></g>`,
		"fallback": "nodo:4k",
	});
}

export default Component;
