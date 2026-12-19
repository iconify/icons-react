import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cwu7jbbiq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cwu7jbbiq"/>`,
		"fallback": "qingicon:arrow-corner-u-down-right",
	});
}

export default Component;
