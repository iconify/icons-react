import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dc0gfbjei.css';
import '../../css/w/w9113jqvj.css';
import '../../css/z/zm3rykbzv.css';
import '../../css/s/satvm6rah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="dc0gfbjei"/><path class="w9113jqvj wm-shine"/><path class="wm-k zm3rykbzv"/><path class="satvm6rah wm-a"/></g>`,
		"fallback": "withicons-kawaii:coins",
	});
}

export default Component;
