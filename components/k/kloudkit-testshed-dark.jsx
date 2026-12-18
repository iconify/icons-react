import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x2mw6abuj.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x2mw6abuj"/>`,
		"fallback": "selfhst:kloudkit-testshed-dark",
	});
}

export default Component;
