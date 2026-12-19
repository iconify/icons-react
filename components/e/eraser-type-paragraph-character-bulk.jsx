import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/m/m2lyxjrcz.css';
import '../../css/c/cuytrrwuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="crk_gxa3y"/><path class="m2lyxjrcz"/><path class="cuytrrwuo"/></g>`,
		"fallback": "fmicon:eraser-type-paragraph-character-bulk",
	});
}

export default Component;
