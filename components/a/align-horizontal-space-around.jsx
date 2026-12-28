import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dpmtxog8s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dpmtxog8s"/>`,
		"fallback": "vadivam:align-horizontal-space-around",
	});
}

export default Component;
