import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pnuu97bwv.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pnuu97bwv"/>`,
		"fallback": "pullo:globe-clock-thin",
	});
}

export default Component;
