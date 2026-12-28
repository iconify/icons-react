import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vn3rjunqf.css';
import '../../css/a/afz0lxtrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vn3rjunqf"/><path class="afz0lxtrq"/></g>`,
		"fallback": "kubai-line:mouse",
	});
}

export default Component;
