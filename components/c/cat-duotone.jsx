import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cp7f7pboz.css';
import '../../css/w/wco-1ubgf.css';
import '../../css/w/wd5c3hbyf.css';
import '../../css/w/w7hll-p6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cp7f7pboz"/><path class="cp7f7pboz"/><path class="wco-1ubgf"/><path class="wd5c3hbyf"/><path class="w7hll-p6z"/></g>`,
		"fallback": "kineticons:cat-duotone",
	});
}

export default Component;
