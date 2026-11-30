import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u4lxtbc0w.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/x/xye74vbbc.css';
import '../../css/v/vbnkdtbyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u4lxtbc0w"/><path class="yisdr-bxs"/><path class="xye74vbbc"/><path class="vbnkdtbyn"/></g>`,
		"fallback": "kubai-line:database-backup",
	});
}

export default Component;
