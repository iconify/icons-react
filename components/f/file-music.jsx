import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ls7ujjblf.css';
import '../../css/v/vwxzfpzoc.css';
import '../../css/k/kvj2gvbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ls7ujjblf"/><path class="vwxzfpzoc"/><path class="kvj2gvbvx"/></g>`,
		"fallback": "kubai-line:file-music",
	});
}

export default Component;
