import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/g/g4ocdje0b.css';
import '../../css/t/t1fyw0nvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="crk_gxa3y"/><path class="g4ocdje0b"/><path class="t1fyw0nvd"/></g>`,
		"fallback": "fmicon:quote-down-square-bulk",
	});
}

export default Component;
