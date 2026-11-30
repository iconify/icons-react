import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wyt-sl71g.css';
import '../../css/r/r9h5ojbku.css';
import '../../css/e/e1tklbcky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wyt-sl71g"/><path class="r9h5ojbku"/><path class="e1tklbcky"/><path class="wyt-sl71g"/></g>`,
		"fallback": "kineticons:playing-cards-duotone",
	});
}

export default Component;
