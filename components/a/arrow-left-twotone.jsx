import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t5py11b2s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t5py11b2s"/>`,
		"fallback": "fmicon:arrow-left-twotone",
	});
}

export default Component;
