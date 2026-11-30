import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hv3f-ut1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hv3f-ut1d"/>`,
		"fallback": "kubai-line:play",
	});
}

export default Component;
