import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qz7a_tbfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qz7a_tbfa"/>`,
		"fallback": "qingicon:cloud-arrow-up-center",
	});
}

export default Component;
