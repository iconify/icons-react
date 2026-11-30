import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h611d8boh.css';
import '../../css/c/cp6ajxbhq.css';
import '../../css/z/zi6i3lb4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h611d8boh"/><path class="cp6ajxbhq"/><path class="zi6i3lb4t"/></g>`,
		"fallback": "kubai-line:switch-camera",
	});
}

export default Component;
