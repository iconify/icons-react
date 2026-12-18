import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wwsn1qbhy.css';
import '../../css/j/jfjjx5pch.css';
import '../../css/h/hfyg8n-ml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wwsn1qbhy"/><path class="jfjjx5pch"/><path class="hfyg8n-ml"/></g>`,
		"fallback": "kubai-line:split",
	});
}

export default Component;
