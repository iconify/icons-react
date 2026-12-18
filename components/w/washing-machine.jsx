import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p4q5wfb2d.css';
import '../../css/w/wmc31acss.css';
import '../../css/w/wjwi5nc0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p4q5wfb2d"/><path class="wmc31acss"/><path class="wjwi5nc0w"/></g>`,
		"fallback": "kubai-line:washing-machine",
	});
}

export default Component;
