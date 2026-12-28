import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xi-5pob7p.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xi-5pob7p"/>`,
		"fallback": "selfhst:attricat",
	});
}

export default Component;
