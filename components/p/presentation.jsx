import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nz3oscbtn.css';
import '../../css/o/owzz4skmh.css';
import '../../css/l/l4hfyxb5v.css';
import '../../css/g/gwn-nzbgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="nz3oscbtn"/><path class="owzz4skmh wm-shine"/><path class="l4hfyxb5v wm-k"/><path class="gwn-nzbgp wm-a"/></g>`,
		"fallback": "withicons-kawaii:presentation",
	});
}

export default Component;
