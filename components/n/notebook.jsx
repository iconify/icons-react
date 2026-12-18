import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o73zni5xg.css';
import '../../css/j/jle-35tdx.css';
import '../../css/p/p-yo8i_dl.css';
import '../../css/b/brs-u8ulo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o73zni5xg"/><path class="jle-35tdx"/><path class="p-yo8i_dl"/><path class="brs-u8ulo"/></g>`,
		"fallback": "kubai-line:notebook",
	});
}

export default Component;
