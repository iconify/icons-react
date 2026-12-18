import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kdgcaj--q.css';
import '../../css/y/ybzgufb4c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kdgcaj--q"/><path class="ybzgufb4c"/>`,
		"fallback": "pikaicons:send-plane-horizontal-contrast",
	});
}

export default Component;
