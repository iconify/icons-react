import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pdq3zwcyj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pdq3zwcyj"/>`,
		"fallback": "biskit:triangle",
	});
}

export default Component;
