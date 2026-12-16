import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/evydwb7lg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="evydwb7lg"/>`,
		"fallback": "withicons:square-play-solid",
	});
}

export default Component;
