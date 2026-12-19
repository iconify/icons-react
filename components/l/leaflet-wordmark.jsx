import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j5qdj_brr.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j5qdj_brr"/>`,
		"fallback": "devicon-plain:leaflet-wordmark",
	});
}

export default Component;
