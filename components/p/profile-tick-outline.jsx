import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t981yebtv.css';
import '../../css/g/g7ej9abev.css';
import '../../css/j/jov0hobyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t981yebtv"/><path class="g7ej9abev"/><path class="jov0hobyy"/></g>`,
		"fallback": "fmicon:profile-tick-outline",
	});
}

export default Component;
