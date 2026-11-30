import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qgtesgh9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qgtesgh9y"/>`,
		"fallback": "kineticons:font-awesome-logo-filled",
	});
}

export default Component;
