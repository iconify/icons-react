import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h11vsuspo.css';
import '../../css/r/rdbyxwbov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h11vsuspo"/><path class="rdbyxwbov"/>`,
		"fallback": "pikaicons:layer-three-duo-stroke",
	});
}

export default Component;
