import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e78s7ebkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e78s7ebkq"/>`,
		"fallback": "qingicon:circle-vert-striped-curve",
	});
}

export default Component;
