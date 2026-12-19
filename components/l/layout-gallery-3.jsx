import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lb2-6_b2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lb2-6_b2y"/>`,
		"fallback": "qingicon:layout-gallery-3",
	});
}

export default Component;
