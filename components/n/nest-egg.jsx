import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r8vlxcbxs.css';
import '../../css/a/a0yl8um7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r8vlxcbxs"/><path class="a0yl8um7v"/></g>`,
		"fallback": "nodo:nest-egg",
	});
}

export default Component;
