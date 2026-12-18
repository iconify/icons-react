import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vqqp05b5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vqqp05b5l"/>`,
		"fallback": "kubai-line:text-cursor",
	});
}

export default Component;
