import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bphw0abab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bphw0abab"/>`,
		"fallback": "qingicon:map-road-simple",
	});
}

export default Component;
