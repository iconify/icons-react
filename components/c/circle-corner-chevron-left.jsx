import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i00pgnb2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i00pgnb2m"/>`,
		"fallback": "qingicon:circle-corner-chevron-left",
	});
}

export default Component;
