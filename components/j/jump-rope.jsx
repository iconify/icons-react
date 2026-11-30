import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x91f7rbcd.css';
import '../../css/k/k2q51-kli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x91f7rbcd"/><path class="k2q51-kli"/></g>`,
		"fallback": "kubai-line:jump-rope",
	});
}

export default Component;
