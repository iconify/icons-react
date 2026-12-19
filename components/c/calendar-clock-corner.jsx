import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iz677hb9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iz677hb9y"/>`,
		"fallback": "qingicon:calendar-clock-corner",
	});
}

export default Component;
