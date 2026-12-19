import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/beene2b4z.css';
import '../../css/j/jhh2bzxrz.css';
import '../../css/g/gsdj6wsoi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="beene2b4z"/><path class="jhh2bzxrz"/><path class="gsdj6wsoi"/></g>`,
		"fallback": "fmicon:gallery-favorite-bold",
	});
}

export default Component;
