import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j34je13xw.css';
import '../../css/e/emz_wbu8z.css';
import '../../css/q/qf7tbcbyb.css';
import '../../css/c/cz-6xlbfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j34je13xw"/><path class="emz_wbu8z"/><path class="qf7tbcbyb"/><path class="cz-6xlbfk"/></g>`,
		"fallback": "kubai-line:container",
	});
}

export default Component;
