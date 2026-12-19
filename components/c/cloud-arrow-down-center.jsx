import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zxrym8b7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zxrym8b7b"/>`,
		"fallback": "qingicon:cloud-arrow-down-center",
	});
}

export default Component;
