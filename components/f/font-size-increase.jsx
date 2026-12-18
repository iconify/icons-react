import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b8svtowiy.css';
import '../../css/w/wm1hjgd4m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b8svtowiy"/><line x1="5.5" x2="12.5" y1="15" y2="15"/><line x1="18.5" x2="18.5" y1="13" y2="4.5"/><path class="wm1hjgd4m"/></g>`,
		"fallback": "nodo:font-size-increase",
	});
}

export default Component;
