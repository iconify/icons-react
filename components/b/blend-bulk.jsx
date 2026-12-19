import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e9il2vb2i.css';
import '../../css/n/nds8irbau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e9il2vb2i"/><path class="nds8irbau"/></g>`,
		"fallback": "fmicon:blend-bulk",
	});
}

export default Component;
