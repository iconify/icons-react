import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k4511obqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k4511obqo"/>`,
		"fallback": "qingicon:search-circle",
	});
}

export default Component;
