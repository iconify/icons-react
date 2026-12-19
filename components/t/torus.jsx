import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mqtg0zdph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mqtg0zdph"/>`,
		"fallback": "qingicon:torus",
	});
}

export default Component;
