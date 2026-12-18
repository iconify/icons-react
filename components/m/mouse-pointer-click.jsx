import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dov5q08cp.css';
import '../../css/o/okdg_t3zw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dov5q08cp"/><path class="okdg_t3zw"/></g>`,
		"fallback": "kubai-line:mouse-pointer-click",
	});
}

export default Component;
