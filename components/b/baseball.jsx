import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wf83ikz_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wf83ikz_w"/>`,
		"fallback": "vadivam:baseball",
	});
}

export default Component;
