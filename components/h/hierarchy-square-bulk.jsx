import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/n/n72wedcjt.css';
import '../../css/a/a1p3qrb1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="crk_gxa3y"/><path class="n72wedcjt"/><path class="a1p3qrb1f"/></g>`,
		"fallback": "fmicon:hierarchy-square-bulk",
	});
}

export default Component;
