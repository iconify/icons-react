import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bi6xzac7w.css';
import '../../css/n/njepqe4qr.css';
import '../../css/s/s06rdfphz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bi6xzac7w"/><path class="njepqe4qr"/><path class="s06rdfphz"/></g>`,
		"fallback": "fmicon:ram-bulk",
	});
}

export default Component;
