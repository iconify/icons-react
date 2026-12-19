import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tyefmdbgl.css';
import '../../css/m/mupbi1png.css';
import '../../css/d/d7z-amxeo.css';
import '../../css/v/v4rzcwbxz.css';
import '../../css/q/qym_xacer.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="tyefmdbgl"/><path class="mupbi1png"/><path class="d7z-amxeo"/><path class="v4rzcwbxz"/><path class="qym_xacer"/></g>`,
		"fallback": "fmicon:note-text-twotone",
	});
}

export default Component;
