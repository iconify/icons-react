import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/s3kmsqrwk.css';
import '../../css/v/vu2ebylky.css';
import '../../css/y/ym_j7vk1i.css';
import '../../css/o/oy7z0p61a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="s3kmsqrwk wm-shadow"/><path class="vu2ebylky wm-shadow"/><path class="ym_j7vk1i"/><path class="oy7z0p61a"/></g>`,
		"fallback": "withicons-brutal:wallet-minimal",
	});
}

export default Component;
