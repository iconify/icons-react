import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iivvo32_r.css';
import '../../css/c/ca9mqx36y.css';
import '../../css/z/z3cl58fdh.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iivvo32_r"/><path class="ca9mqx36y"/><path class="z3cl58fdh"/>`,
		"fallback": "devicon:hack",
	});
}

export default Component;
