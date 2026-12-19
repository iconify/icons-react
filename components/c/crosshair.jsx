import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e07lf09wq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e07lf09wq"/>`,
		"fallback": "qingicon:crosshair",
	});
}

export default Component;
