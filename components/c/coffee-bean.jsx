import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hs6vwdbqg.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hs6vwdbqg"/>`,
		"fallback": "pinhead:coffee-bean",
	});
}

export default Component;
