import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oe8acyvli.css';
import '../../css/j/jwsq_7b9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oe8acyvli"/><path class="jwsq_7b9l"/>`,
		"fallback": "pikaicons:ball-football-duo-solid",
	});
}

export default Component;
