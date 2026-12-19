import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ioyns_83d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ioyns_83d"/>`,
		"fallback": "qingicon:map-pin-minus",
	});
}

export default Component;
