import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ilb7ekrni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ilb7ekrni"/>`,
		"fallback": "qingicon:circle-heart",
	});
}

export default Component;
