import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/h/hz0hbdcxf.css';
import '../../css/i/i2mm2tbis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="hz0hbdcxf"/><path class="i2mm2tbis"/></g>`,
		"fallback": "kubai-line:file-search",
	});
}

export default Component;
