import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mc5oh6egm.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mc5oh6egm"/>`,
		"fallback": "pullo:funnel-plus-bold",
	});
}

export default Component;
