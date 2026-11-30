import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ef-x652lf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ef-x652lf"/>`,
		"fallback": "kineticons:contabo-logo",
	});
}

export default Component;
