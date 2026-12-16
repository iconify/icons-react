import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j3uzkwbyh.css';
import '../../css/p/ps_zegbtn.css';
import '../../css/g/grxu9abdp.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="j3uzkwbyh"/><path class="ps_zegbtn wm-k"/><path class="grxu9abdp wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chart-waterfall",
	});
}

export default Component;
