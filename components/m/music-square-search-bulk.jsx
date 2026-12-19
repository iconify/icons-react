import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cau8fcbbk.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/a/acouy0-xs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cau8fcbbk"/><path class="crk_gxa3y"/><path class="acouy0-xs"/></g>`,
		"fallback": "fmicon:music-square-search-bulk",
	});
}

export default Component;
