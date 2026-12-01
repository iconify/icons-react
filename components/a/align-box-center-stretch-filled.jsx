import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fnnhnub2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fnnhnub2l"/>`,
		"fallback": "tabler:align-box-center-stretch-filled",
	});
}

export default Component;
