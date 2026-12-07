import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gvq_7gbqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gvq_7gbqk"/>`,
		"fallback": "vadivam:asterism",
	});
}

export default Component;
