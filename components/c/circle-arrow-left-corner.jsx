import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rsdp1xblt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rsdp1xblt"/>`,
		"fallback": "qingicon:circle-arrow-left-corner",
	});
}

export default Component;
