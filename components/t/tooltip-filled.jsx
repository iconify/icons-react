import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vtb1_-bgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vtb1_-bgt"/>`,
		"fallback": "tabler:tooltip-filled",
	});
}

export default Component;
