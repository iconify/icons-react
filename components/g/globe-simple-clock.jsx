import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cq2-fk3gq.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cq2-fk3gq"/>`,
		"fallback": "pullo:globe-simple-clock",
	});
}

export default Component;
