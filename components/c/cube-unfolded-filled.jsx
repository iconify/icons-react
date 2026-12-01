import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tfh0_p93k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tfh0_p93k"/>`,
		"fallback": "tabler:cube-unfolded-filled",
	});
}

export default Component;
