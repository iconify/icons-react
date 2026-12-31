import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/weom739_c.css';
import '../../css/a/avl8mfvtj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="weom739_c"/><path class="avl8mfvtj"/></g>`,
		"fallback": "lucide:warehouse-plug",
	});
}

export default Component;
