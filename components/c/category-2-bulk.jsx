import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hisa6fuzt.css';
import '../../css/c/ce2fphd3c.css';
import '../../css/x/xh_lddbwa.css';
import '../../css/o/oz2obk8pz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="hisa6fuzt"/><path class="ce2fphd3c"/><path class="xh_lddbwa"/><path class="oz2obk8pz"/></g>`,
		"fallback": "fmicon:category-2-bulk",
	});
}

export default Component;
