import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/euuragosz.css';
import '../../css/e/e9ybjfy5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="euuragosz"/><path class="e9ybjfy5y"/></g>`,
		"fallback": "fmicon:mouse-square-bold",
	});
}

export default Component;
