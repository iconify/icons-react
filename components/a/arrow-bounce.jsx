import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ulrfv05mm.css';
import '../../css/x/xy7lfgbmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ulrfv05mm"/><path class="xy7lfgbmn"/><line x1="4.5" x2="15" y1="20.25" y2="20.25"/></g>`,
		"fallback": "nodo:arrow-bounce",
	});
}

export default Component;
