import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zhm6n4tgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zhm6n4tgp"/>`,
		"fallback": "kubai-line:audio-waveform",
	});
}

export default Component;
