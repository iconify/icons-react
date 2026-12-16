import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qc_mfwb1w.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qc_mfwb1w"/>`,
		"fallback": "pinhead:neutral-face-in-circle-outline",
	});
}

export default Component;
