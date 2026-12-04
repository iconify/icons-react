import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yd81rqbsj.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yd81rqbsj"/>`,
		"fallback": "devicon:spacy",
	});
}

export default Component;
