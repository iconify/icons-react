import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nxnh5q1qh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nxnh5q1qh"/>`,
		"fallback": "qingicon:git-merge-2",
	});
}

export default Component;
