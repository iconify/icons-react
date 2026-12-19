import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kutcesb0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kutcesb0u"/>`,
		"fallback": "qingicon:circle-dashed-arrow-up-left",
	});
}

export default Component;
