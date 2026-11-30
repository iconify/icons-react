import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r73pyyblg.css';
import '../../css/j/jb4ve5bfx.css';
import '../../css/z/z6ovbcf7s.css';
import '../../css/o/ophx7tuyi.css';
import '../../css/d/d2gpzsh-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r73pyyblg"/><path class="jb4ve5bfx"/><path class="z6ovbcf7s"/><path class="ophx7tuyi"/><path class="d2gpzsh-s"/></g>`,
		"fallback": "kineticons:text-input",
	});
}

export default Component;
