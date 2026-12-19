import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eu0tqjbko.css';
import '../../css/r/re3i00biu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eu0tqjbko"/><path class="re3i00biu"/></g>`,
		"fallback": "fmicon:call-outgoing-outline",
	});
}

export default Component;
