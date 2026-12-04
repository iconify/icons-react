import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mbpn7wbhx.css';

const viewBox = {"width":830.07,"height":530.62};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mbpn7wbhx"/>`,
		"fallback": "thesvg-color:fromkai-light",
	});
}

export default Component;
