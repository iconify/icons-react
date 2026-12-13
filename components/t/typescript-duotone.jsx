import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jtbzejbpp.css';
import '../../css/n/nqvctzbbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jtbzejbpp secondary"/><path class="nqvctzbbg primary"/></g>`,
		"fallback": "iconaut:typescript-duotone",
	});
}

export default Component;
