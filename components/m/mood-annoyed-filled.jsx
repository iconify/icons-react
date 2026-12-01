import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kyrw4zbnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kyrw4zbnx"/>`,
		"fallback": "tabler:mood-annoyed-filled",
	});
}

export default Component;
