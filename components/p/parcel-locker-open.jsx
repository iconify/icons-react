import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/haah4xbtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="haah4xbtr"/>`,
		"fallback": "siunta:parcel-locker-open",
	});
}

export default Component;
