import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f4u66hiyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f4u66hiyi"/>`,
		"fallback": "biskit:chevron-down-wide",
	});
}

export default Component;
