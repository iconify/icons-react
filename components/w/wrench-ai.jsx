import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zxjo9ebci.css';
import '../../css/j/jl3-ozbyo.css';
import '../../css/j/jpu8wybpy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zxjo9ebci"/><path class="jl3-ozbyo"/><path class="jpu8wybpy"/></g>`,
		"fallback": "kubai-line:wrench-ai",
	});
}

export default Component;
