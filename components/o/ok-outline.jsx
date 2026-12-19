import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/prowd6v0a.css';
import '../../css/w/wm77vpb3n.css';
import '../../css/e/e8epybjds.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="prowd6v0a"/><path class="wm77vpb3n"/><path class="e8epybjds"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:ok-outline",
	});
}

export default Component;
