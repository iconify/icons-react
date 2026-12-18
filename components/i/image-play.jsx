import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uzzj9obxc.css';
import '../../css/z/z77w-rbir.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/k/ko1w14trt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uzzj9obxc"/><path class="z77w-rbir"/><path class="tgic7sbbo"/><path class="ko1w14trt"/></g>`,
		"fallback": "kubai-line:image-play",
	});
}

export default Component;
