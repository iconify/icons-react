import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a-x2mjb-k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a-x2mjb-k"/>`,
		"fallback": "kubai-line:hospital-cross",
	});
}

export default Component;
