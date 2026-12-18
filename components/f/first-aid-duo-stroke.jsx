import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wen8s17rv.css';
import '../../css/c/c8hqwzbal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wen8s17rv"/><path class="c8hqwzbal"/>`,
		"fallback": "pikaicons:first-aid-duo-stroke",
	});
}

export default Component;
