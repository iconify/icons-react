import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tma5yombn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tma5yombn"/>`,
		"fallback": "qingicon:home-line-vert",
	});
}

export default Component;
