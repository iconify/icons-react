import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ojcoecnuj.css';
import '../../css/u/u6dur30mq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ojcoecnuj"/><path class="u6dur30mq"/>`,
		"fallback": "pikaicons:layer-two-duo-stroke",
	});
}

export default Component;
