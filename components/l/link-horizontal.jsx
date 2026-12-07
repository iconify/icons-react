import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k12150_0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k12150_0j"/>`,
		"fallback": "vadivam:link-horizontal",
	});
}

export default Component;
