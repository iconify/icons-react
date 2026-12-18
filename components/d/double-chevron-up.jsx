import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/ti5sz5blv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ti5sz5blv"/>`,
		"fallback": "biskit:double-chevron-up",
	});
}

export default Component;
