import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gsi7orbvp.css';
import '../../css/f/fkempjb1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gsi7orbvp"/><path class="fkempjb1q"/>`,
		"fallback": "pikaicons:map-pin",
	});
}

export default Component;
