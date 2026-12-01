import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/svj928qnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="svj928qnv"/>`,
		"fallback": "tabler:square-half-filled",
	});
}

export default Component;
