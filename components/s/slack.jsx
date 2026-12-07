import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lqg7a2b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="lqg7a2b8y"/>`,
		"fallback": "reicon:slack",
	});
}

export default Component;
