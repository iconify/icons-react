import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h6b5tghsg.css';
import '../../css/l/l7bia5acn.css';
import '../../css/p/pxyheqb6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h6b5tghsg"/><path class="l7bia5acn"/><path class="pxyheqb6v"/></g>`,
		"fallback": "fmicon:dollar-square",
	});
}

export default Component;
