import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k_savkbjx.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ny18gybfc.css';
import '../../css/v/v5680jt1h.css';
import '../../css/n/nmzb7tcqe.css';
import '../../css/a/az7pdibeq.css';
import '../../css/o/o01gmwmvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k_savkbjx secondary"/><g class="dt0cm9dhy primary"><path class="ny18gybfc"/><path class="v5680jt1h"/><path class="nmzb7tcqe"/><path class="az7pdibeq"/><path class="o01gmwmvb"/></g>`,
		"fallback": "iconaut:git-duo",
	});
}

export default Component;
