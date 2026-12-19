import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ubw2ezbli.css';
import '../../css/a/afdhrvr_d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ubw2ezbli"/><path class="afdhrvr_d"/></g>`,
		"fallback": "fmicon:user-add-bold",
	});
}

export default Component;
