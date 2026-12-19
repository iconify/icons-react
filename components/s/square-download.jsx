import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tbalvsb7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tbalvsb7q"/>`,
		"fallback": "qingicon:square-download",
	});
}

export default Component;
