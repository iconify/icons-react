import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r4qb1obln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r4qb1obln"/>`,
		"fallback": "qingicon:arrow-down-bracket",
	});
}

export default Component;
