import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zrhf_kbjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zrhf_kbjh"/>`,
		"fallback": "esoteric:point-part-of-fortune",
	});
}

export default Component;
