import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xxmxn0eem.css';
import '../../css/m/mqc5wizkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xxmxn0eem"/><path class="mqc5wizkp"/></g>`,
		"fallback": "kubai-line:heading-6",
	});
}

export default Component;
