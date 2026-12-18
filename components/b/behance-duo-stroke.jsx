import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i2tzyprvm.css';
import '../../css/m/me9c2sbdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i2tzyprvm"/><path class="me9c2sbdo"/>`,
		"fallback": "pikaicons:behance-duo-stroke",
	});
}

export default Component;
