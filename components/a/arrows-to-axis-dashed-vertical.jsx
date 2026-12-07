import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uh0o9zc1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uh0o9zc1t"/>`,
		"fallback": "vadivam:arrows-to-axis-dashed-vertical",
	});
}

export default Component;
