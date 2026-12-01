import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oxqgrt4_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oxqgrt4_a"/>`,
		"fallback": "tabler:creative-commons-nd-filled",
	});
}

export default Component;
