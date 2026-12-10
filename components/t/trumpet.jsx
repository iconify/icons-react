import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bt8n9n0-x.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bt8n9n0-x"/>`,
		"fallback": "pullo:trumpet",
	});
}

export default Component;
