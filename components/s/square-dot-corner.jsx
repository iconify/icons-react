import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e4yq3cbsd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e4yq3cbsd"/>`,
		"fallback": "qingicon:square-dot-corner",
	});
}

export default Component;
