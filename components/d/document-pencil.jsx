import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s8rohxc5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s8rohxc5v"/>`,
		"fallback": "qingicon:document-pencil",
	});
}

export default Component;
