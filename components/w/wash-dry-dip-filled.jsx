import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t9l5hzb9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t9l5hzb9x"/>`,
		"fallback": "tabler:wash-dry-dip-filled",
	});
}

export default Component;
