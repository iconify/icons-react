import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/phy_g38-f.css';

const viewBox = {"width":2279.41,"height":353.7};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="phy_g38-f"/>`,
		"fallback": "thesvg-color:prada",
	});
}

export default Component;
