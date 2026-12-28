import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vcp4bsw2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vcp4bsw2a"/>`,
		"fallback": "tabler:keyboard-escape",
	});
}

export default Component;
