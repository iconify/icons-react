import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l2a4t9b8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l2a4t9b8n"/>`,
		"fallback": "vadivam:person-running",
	});
}

export default Component;
