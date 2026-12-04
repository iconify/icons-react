import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/ht_dw17_l.css';

const viewBox = {"width":615.286,"height":149.225};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ht_dw17_l"/>`,
		"fallback": "thesvg-color:metro-goldwyn-mayer",
	});
}

export default Component;
