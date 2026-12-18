import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ybgsr3ihr.css';
import '../../css/i/is6_vcctw.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/r/r3af1abja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ybgsr3ihr"/><path class="is6_vcctw"/><path class="n9h5_9byn"/><path class="r3af1abja"/></g>`,
		"fallback": "kubai-line:align-justify",
	});
}

export default Component;
