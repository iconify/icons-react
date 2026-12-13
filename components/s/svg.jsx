import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jzre11bxz.css';
import '../../css/r/r-uujmb0k.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jzre11bxz"/><path class="r-uujmb0k"/>`,
		"fallback": "devicon:svg",
	});
}

export default Component;
