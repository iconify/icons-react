import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h0ay_kr-z.css';
import '../../css/o/oy4xfud3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h0ay_kr-z"/><path class="oy4xfud3b"/>`,
		"fallback": "pikaicons:upload-up-solid",
	});
}

export default Component;
