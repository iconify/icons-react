import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yt6a82c_k.css';
import '../../css/d/doibt4bbu.css';
import '../../css/d/d4wjwvbca.css';
import '../../css/f/fc2ni0bnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yt6a82c_k"/><path class="doibt4bbu"/><path class="d4wjwvbca"/><path class="fc2ni0bnz"/></g>`,
		"fallback": "kubai-line:smartphone-nfc",
	});
}

export default Component;
