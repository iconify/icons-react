import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i0hspm_nc.css';
import '../../css/p/ptxggobka.css';
import '../../css/s/ssmjkv1jh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i0hspm_nc"/><path class="ptxggobka"/><path class="ssmjkv1jh"/></g>`,
		"fallback": "kubai-line:armchair",
	});
}

export default Component;
