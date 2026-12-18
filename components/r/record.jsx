import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j64d1hm9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j64d1hm9q"/>`,
		"fallback": "biskit:record",
	});
}

export default Component;
