import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a4tb45b3q.css';
import '../../css/b/b_kmuccjd.css';
import '../../css/q/qgaau30uz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a4tb45b3q"/><path class="b_kmuccjd"/><path class="qgaau30uz"/></g>`,
		"fallback": "fmicon:shuffle-bold",
	});
}

export default Component;
