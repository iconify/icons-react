import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oqwyklzwa.css';
import '../../css/h/h0ay_kr-z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oqwyklzwa"/><path class="h0ay_kr-z"/>`,
		"fallback": "pikaicons:upload-up-duo-solid",
	});
}

export default Component;
