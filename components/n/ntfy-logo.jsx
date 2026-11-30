import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qyu78vb6y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qyu78vb6y"/>`,
		"fallback": "kineticons:ntfy-logo",
	});
}

export default Component;
