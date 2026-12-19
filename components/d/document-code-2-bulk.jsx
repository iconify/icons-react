import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s_ao9tpdb.css';
import '../../css/c/cgq2p5jyr.css';
import '../../css/w/w7ved4bjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s_ao9tpdb"/><path clip-rule="evenodd" class="cgq2p5jyr"/><path class="w7ved4bjh"/></g>`,
		"fallback": "fmicon:document-code-2-bulk",
	});
}

export default Component;
