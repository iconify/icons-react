import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q-s10jwfd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q-s10jwfd"/>`,
		"fallback": "qingicon:expand-arrow-diagonal-flip",
	});
}

export default Component;
