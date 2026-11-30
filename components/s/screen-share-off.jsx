import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hikrnvbho.css';
import '../../css/c/cetl_bc9d.css';
import '../../css/b/bsfsbulgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hikrnvbho"/><path class="cetl_bc9d"/><path class="bsfsbulgj"/></g>`,
		"fallback": "kubai-line:screen-share-off",
	});
}

export default Component;
