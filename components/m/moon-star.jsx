import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/l21lvwbfw.css';
import '../../css/d/d3xucnbsl.css';
import '../../css/m/mggseab-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="l21lvwbfw"/><path class="d3xucnbsl"/><path class="mggseab-j"/></g>`,
		"fallback": "matita:moon-star",
	});
}

export default Component;
