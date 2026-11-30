import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tmmz4hv7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tmmz4hv7j"/>`,
		"fallback": "esoteric:angle-ascendant",
	});
}

export default Component;
