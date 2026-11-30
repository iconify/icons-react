import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nhk0b1b0w.css';
import '../../css/g/gn053va1s.css';
import '../../css/t/tg4d0pdhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nhk0b1b0w"/><path class="gn053va1s"/><path class="tg4d0pdhj"/></g>`,
		"fallback": "kubai-line:unfold-horizontal",
	});
}

export default Component;
