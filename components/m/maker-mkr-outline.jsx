import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/g/gyd2s4bxq.css';
import '../../css/d/dn5f3l41i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="gyd2s4bxq"/><path class="dn5f3l41i"/></g>`,
		"fallback": "fmicon:maker-mkr-outline",
	});
}

export default Component;
