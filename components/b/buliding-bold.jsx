import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h5ya-fu3h.css';
import '../../css/j/j8tdlcbxd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h5ya-fu3h"/><path class="j8tdlcbxd"/></g>`,
		"fallback": "fmicon:buliding-bold",
	});
}

export default Component;
