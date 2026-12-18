import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v0hy9gfvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v0hy9gfvs"/>`,
		"fallback": "kubai-line:bone",
	});
}

export default Component;
