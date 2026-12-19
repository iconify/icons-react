import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u1zfh9b5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u1zfh9b5z"/>`,
		"fallback": "qingicon:2-ellipses-6",
	});
}

export default Component;
