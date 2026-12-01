import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wqn74ybpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wqn74ybpi"/>`,
		"fallback": "tabler:wash-dry-w-filled",
	});
}

export default Component;
