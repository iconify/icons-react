import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sot6vkx7z.css';
import '../../css/r/r0irczb4c.css';
import '../../css/d/d0tdslk7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sot6vkx7z"/><path class="r0irczb4c"/><path class="d0tdslk7b"/></g>`,
		"fallback": "fmicon:archive-bulk",
	});
}

export default Component;
