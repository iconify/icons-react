import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/spzcrvbzk.css';
import '../../css/z/zj01fibpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="spzcrvbzk"/><path class="zj01fibpd"/></g>`,
		"fallback": "kubai-line:key",
	});
}

export default Component;
