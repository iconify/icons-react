import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f1kk_gbum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f1kk_gbum"/>`,
		"fallback": "qingicon:calendar-next-week",
	});
}

export default Component;
