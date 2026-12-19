import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b8olv8d0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b8olv8d0u"/>`,
		"fallback": "qingicon:virus-3",
	});
}

export default Component;
