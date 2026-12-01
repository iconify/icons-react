import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pufv5acbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pufv5acbs"/>`,
		"fallback": "tabler:square-plus-filled",
	});
}

export default Component;
