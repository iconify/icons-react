import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-qzq3dqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-qzq3dqi"/>`,
		"fallback": "kineticons:reflex-logo",
	});
}

export default Component;
