import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r85aytb6l.css';
import '../../css/l/lwi5nqb5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r85aytb6l"/><path class="lwi5nqb5n"/></g>`,
		"fallback": "fmicon:play-circle-bulk",
	});
}

export default Component;
