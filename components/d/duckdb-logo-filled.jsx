import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ud3h0n58h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ud3h0n58h"/>`,
		"fallback": "kineticons:duckdb-logo-filled",
	});
}

export default Component;
