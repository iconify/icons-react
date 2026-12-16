import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/g/gsqrbfrgv.css';
import '../../css/d/dpm02hbhm.css';
import '../../css/u/u4e3f2bfn.css';
import '../../css/g/gwje9mbpl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="gsqrbfrgv"/><path class="dpm02hbhm wm-k"/><path class="u4e3f2bfn wm-k"/><path class="gwje9mbpl wm-a"/></g>`,
		"fallback": "withicons:squirrel-sketch",
	});
}

export default Component;
