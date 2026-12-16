import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fq54zkxly.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fq54zkxly"/>`,
		"fallback": "pinhead:button",
	});
}

export default Component;
