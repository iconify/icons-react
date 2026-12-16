import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yfft8eb1b.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tlb574o9a.css';
import '../../css/s/shcfgnrru.css';
import '../../css/q/qpkwciblh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary yfft8eb1b"/><g class="dt0cm9dhy primary"><path class="tlb574o9a"/><path class="shcfgnrru"/><path class="qpkwciblh"/></g>`,
		"fallback": "iconaut:landscape-duo",
	});
}

export default Component;
