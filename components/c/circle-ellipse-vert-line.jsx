import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/luk46vbpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="luk46vbpd"/>`,
		"fallback": "qingicon:circle-ellipse-vert-line",
	});
}

export default Component;
