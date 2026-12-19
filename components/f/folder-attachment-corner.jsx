import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vp2mgqo3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vp2mgqo3n"/>`,
		"fallback": "qingicon:folder-attachment-corner",
	});
}

export default Component;
