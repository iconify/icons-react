import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/f/fpapavbux.css';
import '../../css/v/vk0oafbfq.css';
import '../../css/p/pwwem3bpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="fpapavbux"/><path class="vk0oafbfq"/><path class="pwwem3bpf"/></g>`,
		"fallback": "fmicon:bubble-twotone",
	});
}

export default Component;
