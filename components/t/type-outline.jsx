import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mnhp0gdks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mnhp0gdks"/>`,
		"fallback": "kubai-line:type-outline",
	});
}

export default Component;
