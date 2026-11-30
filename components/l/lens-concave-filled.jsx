import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nw7m0dbcw.css';
import '../../css/s/surja8yxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nw7m0dbcw"/><path class="surja8yxg"/></g>`,
		"fallback": "kineticons:lens-concave-filled",
	});
}

export default Component;
