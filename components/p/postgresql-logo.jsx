import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j01lu-cnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j01lu-cnd"/>`,
		"fallback": "kineticons:postgresql-logo",
	});
}

export default Component;
