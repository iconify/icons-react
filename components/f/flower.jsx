import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pz4w_0_fs.css';
import '../../css/s/s25-o9b5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pz4w_0_fs"/><path class="s25-o9b5d"/></g>`,
		"fallback": "kubai-line:flower",
	});
}

export default Component;
