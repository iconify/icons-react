import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vae1fjd3w.css';
import '../../css/k/k-v_3zbdf.css';
import '../../css/v/v7t1vhb5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vae1fjd3w"/><path class="k-v_3zbdf"/><path class="v7t1vhb5j"/></g>`,
		"fallback": "kubai-line:folder-lock",
	});
}

export default Component;
