import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qmmywjbql.css';
import '../../css/u/u0taidl-u.css';
import '../../css/k/k1_pudqom.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qmmywjbql"/><path class="u0taidl-u"/><path class="k1_pudqom"/></g>`,
		"fallback": "kubai-line:octagon-pause",
	});
}

export default Component;
