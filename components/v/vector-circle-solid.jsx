import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/azr4r-c1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="azr4r-c1j"/>`,
		"fallback": "iconaut:vector-circle-solid",
	});
}

export default Component;
