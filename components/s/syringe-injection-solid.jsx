import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oi5d4o_ho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oi5d4o_ho"/>`,
		"fallback": "pikaicons:syringe-injection-solid",
	});
}

export default Component;
