import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q8vjiub2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q8vjiub2o"/>`,
		"fallback": "qingicon:camera-off",
	});
}

export default Component;
