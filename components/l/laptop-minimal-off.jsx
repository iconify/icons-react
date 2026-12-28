import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bqihgp3tm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bqihgp3tm"/>`,
		"fallback": "vadivam:laptop-minimal-off",
	});
}

export default Component;
