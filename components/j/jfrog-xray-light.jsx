import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/djihiro7w.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="djihiro7w"/>`,
		"fallback": "selfhst:jfrog-xray-light",
	});
}

export default Component;
