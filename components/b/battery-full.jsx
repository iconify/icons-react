import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a7tel1o4l.css';
import '../../css/f/fliixcbxf.css';
import '../../css/h/hj1ta-bve.css';
import '../../css/g/gz8xyqb1t.css';
import '../../css/n/n3na2tbhu.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="a7tel1o4l"/><path class="fliixcbxf"/><path class="hj1ta-bve wm-shine"/><path class="gz8xyqb1t wm-k"/><path class="n3na2tbhu wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:battery-full",
	});
}

export default Component;
