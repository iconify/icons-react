import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y3r0crbfi.css';
import '../../css/p/pv165b9hq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y3r0crbfi"/><path class="pv165b9hq"/></g>`,
		"fallback": "kubai-line:folder",
	});
}

export default Component;
