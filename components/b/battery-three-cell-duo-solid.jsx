import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z3i3ylwyt.css';
import '../../css/o/ogt4isoby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z3i3ylwyt"/><path class="ogt4isoby"/>`,
		"fallback": "pikaicons:battery-three-cell-duo-solid",
	});
}

export default Component;
