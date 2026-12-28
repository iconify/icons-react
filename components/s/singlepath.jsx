import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vv5_o9b6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vv5_o9b6v"/>`,
		"fallback": "simple-icons:singlepath",
	});
}

export default Component;
