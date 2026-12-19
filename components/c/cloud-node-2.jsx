import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pb7ka2b8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pb7ka2b8i"/>`,
		"fallback": "qingicon:cloud-node-2",
	});
}

export default Component;
