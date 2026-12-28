import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gx8ok_25f.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gx8ok_25f"/>`,
		"fallback": "selfhst:attricat-light",
	});
}

export default Component;
