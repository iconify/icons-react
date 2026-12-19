import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/inw-24xws.css';
import '../../css/x/xsnu1-8nb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="inw-24xws"/><path class="xsnu1-8nb"/></g>`,
		"fallback": "fmicon:dash-dash-bulk",
	});
}

export default Component;
