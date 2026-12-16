import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/ydjsgvb6x.css';
import '../../css/s/swftl2bao.css';
import '../../css/h/hj1ta-bve.css';
import '../../css/g/gz8xyqb1t.css';
import '../../css/v/vct6_bz6v.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ydjsgvb6x"/><path class="swftl2bao"/><path class="hj1ta-bve wm-shine"/><path class="gz8xyqb1t wm-k"/><path class="vct6_bz6v wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:battery",
	});
}

export default Component;
