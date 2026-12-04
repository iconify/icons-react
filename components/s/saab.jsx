import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v_fywvbtj.css';

const viewBox = {"width":400,"height":90};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v_fywvbtj"/>`,
		"fallback": "thesvg-color:saab",
	});
}

export default Component;
