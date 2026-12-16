import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/a19f4mbcf.css';
import '../../css/n/n6s7t-hwg.css';
import '../../css/f/fxb8zzboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="a19f4mbcf"/><path class="n6s7t-hwg wm-k"/><path class="fxb8zzboq wm-a"/></g>`,
		"fallback": "withicons:folder-code-sketch",
	});
}

export default Component;
