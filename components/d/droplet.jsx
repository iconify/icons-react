import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yok9c4b_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yok9c4b_m"/>`,
		"fallback": "kubai-line:droplet",
	});
}

export default Component;
