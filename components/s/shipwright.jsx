import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f7ty9sclz.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f7ty9sclz"/>`,
		"fallback": "devicon-plain:shipwright",
	});
}

export default Component;
