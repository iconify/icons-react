import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xb0f4wq9e.css';
import '../../css/k/kfzxhe6hz.css';
import '../../css/u/uro87dbly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xb0f4wq9e"/><path class="kfzxhe6hz"/><path class="uro87dbly"/></g>`,
		"fallback": "kubai-line:link",
	});
}

export default Component;
