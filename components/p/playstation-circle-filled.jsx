import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mboh_tbvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mboh_tbvs"/>`,
		"fallback": "tabler:playstation-circle-filled",
	});
}

export default Component;
