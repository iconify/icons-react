import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cqj1g2bxl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cqj1g2bxl"/>`,
		"fallback": "qingicon:circle-ellipse-horiz-line",
	});
}

export default Component;
