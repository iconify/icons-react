import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kzy4cbcxg.css';
import '../../css/l/lnsee5b-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kzy4cbcxg"/><path class="lnsee5b-s"/></g>`,
		"fallback": "fmicon:lovely-bold",
	});
}

export default Component;
