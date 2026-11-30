import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iemr8d0jx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iemr8d0jx"/>`,
		"fallback": "kineticons:sass-logo-filled",
	});
}

export default Component;
