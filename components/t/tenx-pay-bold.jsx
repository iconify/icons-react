import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kr5cu0fqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kr5cu0fqb"/>`,
		"fallback": "fmicon:tenx-pay-bold",
	});
}

export default Component;
