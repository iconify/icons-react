import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ef_hi4bnl.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ef_hi4bnl"/>`,
		"fallback": "devicon-plain:projectidx",
	});
}

export default Component;
