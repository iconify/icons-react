import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j-dv986ze.css';
import '../../css/p/p596p2gka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j-dv986ze"/><path class="p596p2gka"/>`,
		"fallback": "pikaicons:twitter-duo-stroke",
	});
}

export default Component;
