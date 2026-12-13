import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ffnk3qgqn.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ffnk3qgqn"/>`,
		"fallback": "selfhst:jfrog-curation-light",
	});
}

export default Component;
