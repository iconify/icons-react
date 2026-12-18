import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jry2i2kbb.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jry2i2kbb"/>`,
		"fallback": "selfhst:endoflife-date-light",
	});
}

export default Component;
