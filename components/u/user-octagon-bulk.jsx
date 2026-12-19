import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/csw6d8ecx.css';
import '../../css/d/dtrvxwmis.css';
import '../../css/t/t2h36_btm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="csw6d8ecx"/><path class="dtrvxwmis"/><path class="t2h36_btm"/></g>`,
		"fallback": "fmicon:user-octagon-bulk",
	});
}

export default Component;
