import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/reb45gbfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="reb45gbfp"/>`,
		"fallback": "kubai-line:navigation",
	});
}

export default Component;
