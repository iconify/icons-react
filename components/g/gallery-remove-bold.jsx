import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z20ml-37l.css';
import '../../css/b/beene2b4z.css';
import '../../css/j/jhh2bzxrz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z20ml-37l"/><path class="beene2b4z"/><path class="jhh2bzxrz"/></g>`,
		"fallback": "fmicon:gallery-remove-bold",
	});
}

export default Component;
