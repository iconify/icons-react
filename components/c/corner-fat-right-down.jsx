import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bvj0sgnbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bvj0sgnbd"/>`,
		"fallback": "qingicon:corner-fat-right-down",
	});
}

export default Component;
