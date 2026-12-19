import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n26e_0bao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n26e_0bao"/>`,
		"fallback": "qingicon:cloud-arrow-up-3",
	});
}

export default Component;
