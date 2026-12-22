import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/slmmuebbg.css';
import '../../css/f/fwu5nnb4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="slmmuebbg"/><rect class="fwu5nnb4a"/></g>`,
		"fallback": "struq:thumbs-down",
	});
}

export default Component;
