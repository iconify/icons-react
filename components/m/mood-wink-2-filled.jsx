import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/noc24ebdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="noc24ebdx"/>`,
		"fallback": "tabler:mood-wink-2-filled",
	});
}

export default Component;
