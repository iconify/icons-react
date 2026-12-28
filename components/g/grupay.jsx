import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mwl296w5d.css';

const viewBox = {"width":836,"height":498};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mwl296w5d"/>`,
		"fallback": "thesvg-color:grupay",
	});
}

export default Component;
