import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ymjxwdbyw.css';
import '../../css/u/u7i1vccfd.css';
import '../../css/v/v6uw1dbib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ymjxwdbyw"/><path class="u7i1vccfd"/><path class="v6uw1dbib"/></g>`,
		"fallback": "kubai-line:shield-lock",
	});
}

export default Component;
