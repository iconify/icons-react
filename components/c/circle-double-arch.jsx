import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y6s-9u54u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y6s-9u54u"/>`,
		"fallback": "qingicon:circle-double-arch",
	});
}

export default Component;
