import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qbenb5k5y.css';
import '../../css/a/ao72wvjgy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qbenb5k5y"/><path class="ao72wvjgy"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:flame-off",
	});
}

export default Component;
