import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jxsr79v9z.css';
import '../../css/j/j-0rz2bif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><rect class="jxsr79v9z"/><path class="j-0rz2bif"/></g>`,
		"fallback": "meteor-icons:battery",
	});
}

export default Component;
