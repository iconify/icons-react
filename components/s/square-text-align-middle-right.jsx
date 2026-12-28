import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vi0_pfbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vi0_pfbvx"/>`,
		"fallback": "vadivam:square-text-align-middle-right",
	});
}

export default Component;
