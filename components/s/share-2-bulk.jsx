import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z_5iz8tor.css';
import '../../css/c/c7qvb0b9h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z_5iz8tor"/><path class="c7qvb0b9h"/></g>`,
		"fallback": "fmicon:share-2-bulk",
	});
}

export default Component;
