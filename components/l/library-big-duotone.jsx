import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w9hmsn6yf.css';
import '../../css/n/nm4is61gg.css';
import '../../css/z/z3c71dbbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w9hmsn6yf"/><path class="nm4is61gg"/><path class="w9hmsn6yf"/><path class="z3c71dbbg"/><path class="nm4is61gg"/></g>`,
		"fallback": "kineticons:library-big-duotone",
	});
}

export default Component;
