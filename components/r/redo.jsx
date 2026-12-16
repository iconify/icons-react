import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jn2-2fttm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jn2-2fttm"/>`,
		"fallback": "meteor-icons:redo",
	});
}

export default Component;
