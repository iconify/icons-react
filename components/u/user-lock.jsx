import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e3bgwy-xz.css';
import '../../css/t/tqrz16gia.css';
import '../../css/r/rkbupzb-q.css';
import '../../css/a/acnfsabbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e3bgwy-xz"/><path class="tqrz16gia"/><path class="rkbupzb-q"/><path class="acnfsabbh"/></g>`,
		"fallback": "kubai-line:user-lock",
	});
}

export default Component;
