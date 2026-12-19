import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b2yscpb1b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b2yscpb1b"/>`,
		"fallback": "qingicon:square-arrow-in-up-left-s",
	});
}

export default Component;
