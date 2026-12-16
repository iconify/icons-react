import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qevnto7eo.css';
import '../../css/j/jz854fiyx.css';
import '../../css/b/bi569v0ek.css';
import '../../css/f/fe_2iqbtt.css';
import '../../css/s/s40pnrbcy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="qevnto7eo"/><path class="jz854fiyx wm-shine"/><path class="bi569v0ek wm-k"/><path class="fe_2iqbtt wm-a"/><path class="s40pnrbcy wm-s"/></g>`,
		"fallback": "withicons-kawaii:server-crash",
	});
}

export default Component;
