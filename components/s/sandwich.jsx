import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r9c-uwbql.css';
import '../../css/l/lzy9d531y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r9c-uwbql"/><path class="lzy9d531y"/></g>`,
		"fallback": "vadivam:sandwich",
	});
}

export default Component;
