import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkp5_tm2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dkp5_tm2x"/>`,
		"fallback": "pikaicons:multiple-cross-cancel-square",
	});
}

export default Component;
