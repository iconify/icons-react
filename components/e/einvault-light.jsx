import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eqbvht5pc.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eqbvht5pc"/>`,
		"fallback": "selfhst:einvault-light",
	});
}

export default Component;
