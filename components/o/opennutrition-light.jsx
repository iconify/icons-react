import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nxr1921gx.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nxr1921gx"/>`,
		"fallback": "selfhst:opennutrition-light",
	});
}

export default Component;
