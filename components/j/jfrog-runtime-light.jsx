import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m8sc5rj2s.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m8sc5rj2s"/>`,
		"fallback": "selfhst:jfrog-runtime-light",
	});
}

export default Component;
