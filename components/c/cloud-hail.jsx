import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zgznnvbya.css';
import '../../css/r/r1wym3b1b.css';
import '../../css/u/uru1wognb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zgznnvbya"/><path class="r1wym3b1b"/><path class="uru1wognb"/></g>`,
		"fallback": "kubai-line:cloud-hail",
	});
}

export default Component;
