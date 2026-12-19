import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/x/xaijqtwxq.css';
import '../../css/n/n7_z2tbnm.css';
import '../../css/c/c69fizd8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="xaijqtwxq"/><path class="n7_z2tbnm"/><path class="c69fizd8w"/></g>`,
		"fallback": "fmicon:key-square-outline",
	});
}

export default Component;
