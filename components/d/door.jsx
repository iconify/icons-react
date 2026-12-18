import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/q/qlx_w6buh.css';
import '../../css/a/a3wqafbuh.css';
import '../../css/o/opr6xcckh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="qlx_w6buh"/><path class="a3wqafbuh"/><path class="opr6xcckh"/></g>`,
		"fallback": "biskit:door",
	});
}

export default Component;
