import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jdbd8nb6y.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eno1mhapt.css';
import '../../css/x/x6wdpdbhs.css';
import '../../css/v/v-vvtj5cj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jdbd8nb6y secondary"/><g class="dt0cm9dhy primary"><path class="eno1mhapt"/><path class="x6wdpdbhs"/><path class="v-vvtj5cj"/></g>`,
		"fallback": "iconaut:moonrise-duo",
	});
}

export default Component;
