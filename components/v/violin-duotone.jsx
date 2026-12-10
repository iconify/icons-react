import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fsg9jyb8n.css';
import '../../css/a/arq28sd1c.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="fsg9jyb8n"/><path class="arq28sd1c"/></g>`,
		"fallback": "pullo:violin-duotone",
	});
}

export default Component;
