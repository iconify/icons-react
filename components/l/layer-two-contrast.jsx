import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z3rjcccxv.css';
import '../../css/k/kd42674nu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z3rjcccxv"/><path class="kd42674nu"/>`,
		"fallback": "pikaicons:layer-two-contrast",
	});
}

export default Component;
