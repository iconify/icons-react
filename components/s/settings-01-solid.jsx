import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rvet2_0nb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rvet2_0nb"/>`,
		"fallback": "pikaicons:settings-01-solid",
	});
}

export default Component;
