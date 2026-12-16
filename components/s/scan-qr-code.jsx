import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j4nugpcaj.css';
import '../../css/l/lo5jb7bkp.css';
import '../../css/p/p_12qyn0n.css';
import '../../css/h/h68sv62hz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="j4nugpcaj"/><path class="lo5jb7bkp wm-k"/><path class="p_12qyn0n wm-a"/><path class="h68sv62hz wm-deco"/></g>`,
		"fallback": "withicons-kawaii:scan-qr-code",
	});
}

export default Component;
