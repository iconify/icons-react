import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j940ol91w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j940ol91w"/>`,
		"fallback": "qingicon:circle-check-big",
	});
}

export default Component;
