import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b_vr8ubug.css';
import '../../css/y/yz5c2ybqg.css';
import '../../css/i/imlzuyb1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b_vr8ubug"/><path class="yz5c2ybqg"/><path class="imlzuyb1o"/></g>`,
		"fallback": "kubai-line:folder-archive",
	});
}

export default Component;
