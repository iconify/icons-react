import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/auud6tr6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="auud6tr6i"/>`,
		"fallback": "kineticons:airbrake-logo-filled",
	});
}

export default Component;
