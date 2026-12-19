import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w8gro5b9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w8gro5b9p"/>`,
		"fallback": "qingicon:refresh-yen",
	});
}

export default Component;
