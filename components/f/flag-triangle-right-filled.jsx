import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cvwpg2b7y.css';
import '../../css/b/bbvp-pb-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cvwpg2b7y"/><path class="bbvp-pb-f"/></g>`,
		"fallback": "kineticons:flag-triangle-right-filled",
	});
}

export default Component;
