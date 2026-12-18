import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y90l3ubmy.css';
import '../../css/u/u4hx5fbol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y90l3ubmy"/><path class="u4hx5fbol"/>`,
		"fallback": "pikaicons:calendar-check-duo-solid",
	});
}

export default Component;
