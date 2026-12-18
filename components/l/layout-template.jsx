import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htjunliwb.css';
import '../../css/n/n659v9y1i.css';
import '../../css/c/c0ldqsizp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htjunliwb"/><path class="n659v9y1i"/><path class="c0ldqsizp"/></g>`,
		"fallback": "kubai-line:layout-template",
	});
}

export default Component;
