import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v2h_fjyte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v2h_fjyte"/>`,
		"fallback": "tabler:align-box-left-stretch-filled",
	});
}

export default Component;
