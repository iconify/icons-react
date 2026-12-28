import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jl66lhbui.css';
import '../../css/k/kqoov3jsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jl66lhbui"/><path class="kqoov3jsc"/></g>`,
		"fallback": "vadivam:jacket",
	});
}

export default Component;
