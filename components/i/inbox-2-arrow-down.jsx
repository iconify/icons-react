import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vjw_p2qjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vjw_p2qjr"/>`,
		"fallback": "qingicon:inbox-2-arrow-down",
	});
}

export default Component;
