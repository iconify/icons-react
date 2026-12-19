import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v__e62xqi.css';
import '../../css/y/yel_1tu3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v__e62xqi"/><path class="yel_1tu3x"/></g>`,
		"fallback": "fmicon:undo-twotone",
	});
}

export default Component;
