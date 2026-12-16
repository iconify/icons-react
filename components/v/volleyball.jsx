import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jbc13cctw.css';
import '../../css/h/h_19y14di.css';
import '../../css/z/zu3iteb4a.css';
import '../../css/w/w2ov42b2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="jbc13cctw"/><path class="h_19y14di wm-shine"/><path class="wm-k zu3iteb4a"/><path class="w2ov42b2v wm-a"/></g>`,
		"fallback": "withicons-kawaii:volleyball",
	});
}

export default Component;
