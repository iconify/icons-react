import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c47vth0oy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c47vth0oy"/>`,
		"fallback": "qingicon:git-merge-conflict",
	});
}

export default Component;
