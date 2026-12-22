import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b8n30xb5g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b8n30xb5g"/>`,
		"fallback": "matita:message-square",
	});
}

export default Component;
