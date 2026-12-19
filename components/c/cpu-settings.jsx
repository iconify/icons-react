import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g4etodb8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g4etodb8y"/>`,
		"fallback": "qingicon:cpu-settings",
	});
}

export default Component;
