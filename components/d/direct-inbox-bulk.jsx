import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/ne63mnbwr.css';
import '../../css/f/fqfo3z1lb.css';
import '../../css/v/v5eydpbjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ne63mnbwr"/><path class="fqfo3z1lb"/><path class="v5eydpbjl"/></g>`,
		"fallback": "fmicon:direct-inbox-bulk",
	});
}

export default Component;
