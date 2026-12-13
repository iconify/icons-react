import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c3eba2bbl.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c3eba2bbl"/>`,
		"fallback": "selfhst:jfrog-connect-dark",
	});
}

export default Component;
