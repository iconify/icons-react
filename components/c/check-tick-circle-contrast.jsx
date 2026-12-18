import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oy3iymb7t.css';
import '../../css/p/p1rxw5qph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oy3iymb7t"/><path class="p1rxw5qph"/>`,
		"fallback": "pikaicons:check-tick-circle-contrast",
	});
}

export default Component;
