import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l_tds8bmt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l_tds8bmt"/>`,
		"fallback": "vadivam:rose",
	});
}

export default Component;
