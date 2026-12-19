import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v3rbmqb6i.css';
import '../../css/k/kqtz53bxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v3rbmqb6i"/><path class="kqtz53bxi"/></g>`,
		"fallback": "fmicon:bill-bold",
	});
}

export default Component;
