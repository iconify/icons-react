import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qld8_my9n.css';
import '../../css/p/p_2qw7b5a.css';
import '../../css/v/v1uugz1ug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qld8_my9n"/><path class="p_2qw7b5a"/><path class="v1uugz1ug"/></g>`,
		"fallback": "kubai-line:book-x",
	});
}

export default Component;
