import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a4ectw1gh.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a4ectw1gh"/>`,
		"fallback": "devicon-plain:riscv",
	});
}

export default Component;
