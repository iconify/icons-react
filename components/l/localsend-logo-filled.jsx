import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b_05v5idz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b_05v5idz"/>`,
		"fallback": "kineticons:localsend-logo-filled",
	});
}

export default Component;
