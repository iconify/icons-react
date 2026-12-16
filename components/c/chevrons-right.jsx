import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iywf2_pdx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iywf2_pdx"/>`,
		"fallback": "meteor-icons:chevrons-right",
	});
}

export default Component;
