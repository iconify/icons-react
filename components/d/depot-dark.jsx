import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ivr369bye.css';

const viewBox = {"width":210,"height":210};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ivr369bye"/>`,
		"fallback": "thesvg-color:depot-dark",
	});
}

export default Component;
