import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/u/ud20l5b-u.css';
import '../../css/f/f16nmfdrw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="ud20l5b-u"/><path class="f16nmfdrw"/></g>`,
		"fallback": "fmicon:emercoin-emc-outline",
	});
}

export default Component;
