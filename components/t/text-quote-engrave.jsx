import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a7u4-hb7z.css';
import '../../css/j/jds3qcckd.css';
import '../../css/z/z4aesu41i.css';
import '../../css/x/xlpj3sb5t.css';
import '../../css/n/nkim8cbjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="a7u4-hb7z wm-k"/><path class="jds3qcckd wm-a"/><path class="wm-shadow z4aesu41i"/><path class="wm-k xlpj3sb5t"/><path class="nkim8cbjd wm-a"/></g>`,
		"fallback": "withicons:text-quote-engrave",
	});
}

export default Component;
