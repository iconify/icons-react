import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qtuo9wpuf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qtuo9wpuf"/>`,
		"fallback": "qingicon:lock",
	});
}

export default Component;
