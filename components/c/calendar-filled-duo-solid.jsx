import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y90l3ubmy.css';
import '../../css/p/pbuec0bvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y90l3ubmy"/><path class="pbuec0bvg"/>`,
		"fallback": "pikaicons:calendar-filled-duo-solid",
	});
}

export default Component;
