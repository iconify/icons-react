import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hg65434hn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hg65434hn"/>`,
		"fallback": "kineticons:eclipse-mosquitto-logo",
	});
}

export default Component;
