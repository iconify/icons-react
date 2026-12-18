import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q6ysfxbdj.css';
import '../../css/y/y9a6x7bbt.css';
import '../../css/z/z2aryzimf.css';
import '../../css/v/vzhxz05tk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="q6ysfxbdj"/><path class="y9a6x7bbt"/><path class="z2aryzimf"/><path class="vzhxz05tk"/></g>`,
		"fallback": "kubai-line:podcast",
	});
}

export default Component;
