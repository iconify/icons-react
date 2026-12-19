import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/acic4gb7e.css';
import '../../css/o/o7lzgpb3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="acic4gb7e"/><path class="o7lzgpb3c"/></g>`,
		"fallback": "fmicon:forbidden-2-bulk",
	});
}

export default Component;
