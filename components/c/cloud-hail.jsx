import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh8j08bag.css';
import '../../css/d/d6o08wbog.css';
import '../../css/f/f74i9zsld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kh8j08bag"/><path class="d6o08wbog"/><path class="f74i9zsld"/></g>`,
		"fallback": "kubai-line:cloud-hail",
	});
}

export default Component;
