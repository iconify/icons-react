import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c93ieeibo.css';
import '../../css/z/zl1a0q-ah.css';
import '../../css/v/vjn46e24b.css';
import '../../css/g/gtx0a685m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c93ieeibo"/><path class="zl1a0q-ah"/><path class="vjn46e24b"/><path class="gtx0a685m"/></g>`,
		"fallback": "fmicon:wallet-search-bold",
	});
}

export default Component;
