import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hxnwx_9jg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hxnwx_9jg"/>`,
		"fallback": "tabler:wash-dry-1-filled",
	});
}

export default Component;
