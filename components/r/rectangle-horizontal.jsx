import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ffg-0yn9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ffg-0yn9a"/>`,
		"fallback": "kineticons:rectangle-horizontal",
	});
}

export default Component;
