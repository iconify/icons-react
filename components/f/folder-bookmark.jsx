import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b_vr8ubug.css';
import '../../css/k/kh7bk6b1i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b_vr8ubug"/><path class="kh7bk6b1i"/></g>`,
		"fallback": "kubai-line:folder-bookmark",
	});
}

export default Component;
