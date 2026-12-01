import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vf9fn7zpo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vf9fn7zpo"/>`,
		"fallback": "tabler:playstation-square-filled",
	});
}

export default Component;
