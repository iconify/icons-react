import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/my9j34bfw.css';
import '../../css/h/h97z2h74q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="my9j34bfw"/><path class="h97z2h74q"/></g>`,
		"fallback": "fmicon:backward-outline",
	});
}

export default Component;
