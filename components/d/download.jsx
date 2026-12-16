import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exlml80my.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="exlml80my"/>`,
		"fallback": "meteor-icons:download",
	});
}

export default Component;
