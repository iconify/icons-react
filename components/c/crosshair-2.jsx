import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/huqwm_9-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="huqwm_9-t"/>`,
		"fallback": "qingicon:crosshair-2",
	});
}

export default Component;
