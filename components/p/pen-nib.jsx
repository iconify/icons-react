import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k6ms98o3t.css';
import '../../css/f/f003u8abl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><circle class="k6ms98o3t"/><path class="f003u8abl"/></g>`,
		"fallback": "meteor-icons:pen-nib",
	});
}

export default Component;
