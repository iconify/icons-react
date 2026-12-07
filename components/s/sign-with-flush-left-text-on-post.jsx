import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hgu33rbzq.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hgu33rbzq"/>`,
		"fallback": "pinhead:sign-with-flush-left-text-on-post",
	});
}

export default Component;
