import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/psapwkb3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="psapwkb3g"/>`,
		"fallback": "qingicon:scan-check",
	});
}

export default Component;
