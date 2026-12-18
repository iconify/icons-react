import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l35q20b6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l35q20b6v"/>`,
		"fallback": "pikaicons:headphones",
	});
}

export default Component;
