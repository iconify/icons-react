import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m7duc9bao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m7duc9bao"/>`,
		"fallback": "vadivam:align-vertical-space-around",
	});
}

export default Component;
