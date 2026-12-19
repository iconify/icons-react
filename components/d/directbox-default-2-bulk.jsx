import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a4tcqxmoo.css';
import '../../css/i/iosjdfbjc.css';
import '../../css/r/r_lgmcblp.css';
import '../../css/p/poli7pb9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a4tcqxmoo"/><path class="iosjdfbjc"/><path class="r_lgmcblp"/><path class="poli7pb9v"/></g>`,
		"fallback": "fmicon:directbox-default-2-bulk",
	});
}

export default Component;
