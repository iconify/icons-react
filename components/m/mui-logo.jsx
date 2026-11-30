import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ax2sx9iao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ax2sx9iao"/>`,
		"fallback": "kineticons:mui-logo",
	});
}

export default Component;
