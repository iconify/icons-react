import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zjc8k9bri.css';

const viewBox = {"width":830.07,"height":530.62};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zjc8k9bri"/>`,
		"fallback": "thesvg-color:fromkai-dark",
	});
}

export default Component;
