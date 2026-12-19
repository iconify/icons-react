import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c4t_62b4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c4t_62b4k"/>`,
		"fallback": "qingicon:loadbalancer",
	});
}

export default Component;
