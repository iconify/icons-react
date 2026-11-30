import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gkg5-5b5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gkg5-5b5q"/>`,
		"fallback": "tabler:sort-ascending-off",
	});
}

export default Component;
