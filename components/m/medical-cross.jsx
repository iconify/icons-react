import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k6czy7b3a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k6czy7b3a"/>`,
		"fallback": "nodo:medical-cross",
	});
}

export default Component;
