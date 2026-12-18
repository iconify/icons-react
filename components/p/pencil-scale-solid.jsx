import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ip2xqcbyg.css';
import '../../css/k/kd2bmubfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ip2xqcbyg"/><path class="kd2bmubfm"/>`,
		"fallback": "pikaicons:pencil-scale-solid",
	});
}

export default Component;
