import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mzavb3ozt.css';
import '../../css/n/nyl59rfbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mzavb3ozt"/><circle class="nyl59rfbs"/></g>`,
		"fallback": "nodo:tag",
	});
}

export default Component;
