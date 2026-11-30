import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hqa42_btf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hqa42_btf"/>`,
		"fallback": "esoteric:asteroid-pallas",
	});
}

export default Component;
