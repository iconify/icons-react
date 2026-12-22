import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/upd__1ber.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="upd__1ber"/>`,
		"fallback": "devicon-plain:crio",
	});
}

export default Component;
