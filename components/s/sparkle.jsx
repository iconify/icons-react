import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vtwcx6b7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vtwcx6b7p"/>`,
		"fallback": "kubai-line:sparkle",
	});
}

export default Component;
