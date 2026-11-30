import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tb1x-0_hf.css';
import '../../css/q/qo7sorbdo.css';
import '../../css/e/eeny4iwft.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tb1x-0_hf"/><path class="qo7sorbdo"/><path class="eeny4iwft"/></g>`,
		"fallback": "kubai-line:code",
	});
}

export default Component;
