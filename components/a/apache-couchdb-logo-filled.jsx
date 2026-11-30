import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sct9y0xjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sct9y0xjj"/>`,
		"fallback": "kineticons:apache-couchdb-logo-filled",
	});
}

export default Component;
