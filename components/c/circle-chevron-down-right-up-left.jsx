import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lmrg05rxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lmrg05rxt"/>`,
		"fallback": "qingicon:circle-chevron-down-right-up-left",
	});
}

export default Component;
