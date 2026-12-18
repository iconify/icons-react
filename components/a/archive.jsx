import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rgp6xebrc.css';
import '../../css/y/y0vclzc5j.css';
import '../../css/n/n6giloudl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rgp6xebrc"/><path class="y0vclzc5j"/><path class="n6giloudl"/></g>`,
		"fallback": "kubai-line:archive",
	});
}

export default Component;
