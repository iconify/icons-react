import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pmojb8viu.css';
import '../../css/h/h2rjl3k6i.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pmojb8viu"/><path class="h2rjl3k6i"/></g>`,
		"fallback": "pullo:globe-simple-pin-duotone",
	});
}

export default Component;
