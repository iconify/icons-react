import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2wybpbri.css';
import '../../css/i/i6um4ohgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c2wybpbri"/><path class="i6um4ohgu"/></g>`,
		"fallback": "nodo:number-3",
	});
}

export default Component;
