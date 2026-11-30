import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hltj-cyoq.css';
import '../../css/h/hnx-hhbrk.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/k/kdxyuyb3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hltj-cyoq"/><path class="hnx-hhbrk"/><path class="sxs-rfblv"/><path class="kdxyuyb3o"/></g>`,
		"fallback": "kineticons:zap-off",
	});
}

export default Component;
