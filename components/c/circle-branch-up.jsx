import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tl18vzb7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tl18vzb7a"/>`,
		"fallback": "qingicon:circle-branch-up",
	});
}

export default Component;
