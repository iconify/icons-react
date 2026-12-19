import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q-yv41qjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q-yv41qjt"/>`,
		"fallback": "qingicon:chronusdb",
	});
}

export default Component;
