import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ndwl2gjjc.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ndwl2gjjc"/>`,
		"fallback": "selfhst:silentsuite-light",
	});
}

export default Component;
