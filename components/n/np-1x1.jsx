import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/elokbyb5f.css';
import '../../css/v/v0ohexbkc.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="elokbyb5f"/><path class="v0ohexbkc"/></g>`,
		"fallback": "flag:np-1x1",
	});
}

export default Component;
