import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g9_7wbcoy.css';
import '../../css/p/p1ickubyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g9_7wbcoy"/><path class="p1ickubyp"/>`,
		"fallback": "pikaicons:search-big-duo-stroke",
	});
}

export default Component;
