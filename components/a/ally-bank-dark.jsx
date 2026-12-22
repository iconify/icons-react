import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pngt6hb5c.css';

const viewBox = {"width":300,"height":171};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pngt6hb5c"/>`,
		"fallback": "thesvg-color:ally-bank-dark",
	});
}

export default Component;
