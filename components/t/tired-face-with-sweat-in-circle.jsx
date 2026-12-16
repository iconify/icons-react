import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kiqk7ub5g.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kiqk7ub5g"/>`,
		"fallback": "pinhead:tired-face-with-sweat-in-circle",
	});
}

export default Component;
