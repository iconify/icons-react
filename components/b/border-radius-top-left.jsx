import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/ssxgfsbln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ssxgfsbln"/>`,
		"fallback": "qingicon:border-radius-top-left",
	});
}

export default Component;
