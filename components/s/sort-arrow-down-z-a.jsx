import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/akmit_ede.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="akmit_ede"/>`,
		"fallback": "qingicon:sort-arrow-down-z-a",
	});
}

export default Component;
