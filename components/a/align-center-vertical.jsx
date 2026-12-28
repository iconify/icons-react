import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/snt3zobpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="snt3zobpe"/>`,
		"fallback": "vadivam:align-center-vertical",
	});
}

export default Component;
