import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vkn9n8qxc.css';
import '../../css/n/nkpqaib1u.css';
import '../../css/t/tcogqvxme.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vkn9n8qxc"/><path class="nkpqaib1u"/><path class="tcogqvxme"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:clock-ai",
	});
}

export default Component;
