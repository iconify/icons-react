import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tsvowhbrv.css';
import '../../css/k/kictbztqf.css';
import '../../css/e/eu3wgtvfo.css';
import '../../css/d/dcoggdc0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="tsvowhbrv"/><path class="kictbztqf"/><path class="eu3wgtvfo"/><path class="dcoggdc0f"/></g>`,
		"fallback": "matita:bot-message-square",
	});
}

export default Component;
