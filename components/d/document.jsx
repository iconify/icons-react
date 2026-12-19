import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dh3b3vbaj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dh3b3vbaj"/>`,
		"fallback": "qingicon:document",
	});
}

export default Component;
