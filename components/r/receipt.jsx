import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/twpalqb4n.css';
import '../../css/y/yo1vjybde.css';
import '../../css/w/wavckci_u.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="twpalqb4n"/><path class="yo1vjybde"/><path class="wavckci_u"/></g>`,
		"fallback": "kubai-duotone:receipt",
	});
}

export default Component;
