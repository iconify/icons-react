import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mcdl0-bpq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mcdl0-bpq"/>`,
		"fallback": "cbi:bazarr",
	});
}

export default Component;
