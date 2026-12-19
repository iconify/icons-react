import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a7u1q3b6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a7u1q3b6g"/>`,
		"fallback": "qingicon:shape-star-4-round",
	});
}

export default Component;
