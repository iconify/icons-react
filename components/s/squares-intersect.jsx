import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh-cscc9c.css';
import '../../css/y/yb0bwztuj.css';
import '../../css/a/auyx7pblu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kh-cscc9c"/><path class="yb0bwztuj"/><path class="auyx7pblu"/></g>`,
		"fallback": "kubai-line:squares-intersect",
	});
}

export default Component;
