import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o_odad2gq.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o_odad2gq"/>`,
		"fallback": "pullo:globe-pin-thin",
	});
}

export default Component;
