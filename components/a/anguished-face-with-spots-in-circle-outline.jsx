import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b0_r-elfk.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b0_r-elfk"/>`,
		"fallback": "pinhead:anguished-face-with-spots-in-circle-outline",
	});
}

export default Component;
