import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/km01fkm9p.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="km01fkm9p"/>`,
		"fallback": "devicon-plain:hack",
	});
}

export default Component;
