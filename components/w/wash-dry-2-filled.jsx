import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a-z-9l33o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a-z-9l33o"/>`,
		"fallback": "tabler:wash-dry-2-filled",
	});
}

export default Component;
