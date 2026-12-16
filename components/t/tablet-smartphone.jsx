import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xakqzkb7p.css';
import '../../css/z/zn8s27bmq.css';
import '../../css/d/dodffeh_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-k xakqzkb7p"/><path class="wm-a zn8s27bmq"/><path class="dodffeh_e"/></g>`,
		"fallback": "withicons-bauhaus:tablet-smartphone",
	});
}

export default Component;
