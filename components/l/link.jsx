import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zf3dmdbkg.css';
import '../../css/i/i3swwzply.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zf3dmdbkg"/><path class="i3swwzply"/></g>`,
		"fallback": "nodo:link",
	});
}

export default Component;
