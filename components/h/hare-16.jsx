import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q38i42ezp.css';
import '../../css/s/s6qrgwbax.css';
import '../../css/i/it6vv4rkm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-path="url(#SVGjfi1Ycck)" class="cuyn6tgcc"><path class="q38i42ezp"/><path clip-rule="evenodd" class="s6qrgwbax"/></g><defs><clipPath id="SVGjfi1Ycck"><path class="it6vv4rkm"/></clipPath></defs>`,
		"fallback": "qlementine-icons:hare-16",
	});
}

export default Component;
