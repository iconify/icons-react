import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p6isur2td.css';
import '../../css/p/porhd0bpb.css';
import '../../css/i/i4gr2t_9b.css';
import '../../css/z/zawbi9b4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="p6isur2td"/><path class="porhd0bpb wm-shadow"/><path class="i4gr2t_9b"/><path class="zawbi9b4u"/></g>`,
		"fallback": "withicons:abacus-engrave",
	});
}

export default Component;
