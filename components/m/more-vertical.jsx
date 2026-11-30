import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j4_cfnb-t.css';
import '../../css/i/iphwh6h1s.css';
import '../../css/j/j-aosiyce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j4_cfnb-t"/><path class="iphwh6h1s"/><path class="j-aosiyce"/></g>`,
		"fallback": "kubai-line:more-vertical",
	});
}

export default Component;
