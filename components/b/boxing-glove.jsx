import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ujrmkhzmb.css';
import '../../css/e/epyfcpv9u.css';
import '../../css/p/ptdm8vbxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ujrmkhzmb"/><path class="epyfcpv9u"/><path class="ptdm8vbxh"/></g>`,
		"fallback": "kubai-line:boxing-glove",
	});
}

export default Component;
