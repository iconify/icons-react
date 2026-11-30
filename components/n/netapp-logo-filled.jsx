import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ewi2ylvwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ewi2ylvwr"/>`,
		"fallback": "kineticons:netapp-logo-filled",
	});
}

export default Component;
