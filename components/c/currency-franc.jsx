import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mrxyqvb5n.css';
import '../../css/e/eknrup07v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mrxyqvb5n"/><path class="eknrup07v"/></g>`,
		"fallback": "kubai-line:currency-franc",
	});
}

export default Component;
