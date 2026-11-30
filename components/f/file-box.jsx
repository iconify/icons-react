import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/z/zgrf5bcgq.css';
import '../../css/t/tk6i_tbyd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="zgrf5bcgq"/><path class="tk6i_tbyd"/></g>`,
		"fallback": "kubai-line:file-box",
	});
}

export default Component;
