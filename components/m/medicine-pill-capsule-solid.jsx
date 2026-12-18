import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a41jhdbdk.css';
import '../../css/o/onv1dk3vk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="a41jhdbdk"/><path class="onv1dk3vk"/>`,
		"fallback": "pikaicons:medicine-pill-capsule-solid",
	});
}

export default Component;
