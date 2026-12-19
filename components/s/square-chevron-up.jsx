import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ors0kpblm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ors0kpblm"/>`,
		"fallback": "qingicon:square-chevron-up",
	});
}

export default Component;
