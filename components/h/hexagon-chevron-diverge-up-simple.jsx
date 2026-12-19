import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vxk0rbf9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vxk0rbf9p"/>`,
		"fallback": "qingicon:hexagon-chevron-diverge-up-simple",
	});
}

export default Component;
