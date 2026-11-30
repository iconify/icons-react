import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fublu0bvf.css';
import '../../css/v/v6y988unk.css';
import '../../css/n/nwet6ocrw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fublu0bvf"/><path class="v6y988unk"/><path class="nwet6ocrw"/></g>`,
		"fallback": "kineticons:brush",
	});
}

export default Component;
