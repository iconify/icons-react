import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pn18lnbrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pn18lnbrg"/>`,
		"fallback": "fmicon:refresh-2-bold",
	});
}

export default Component;
