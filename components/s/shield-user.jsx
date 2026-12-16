import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iklt5abmc.css';
import '../../css/j/jb4b8-pga.css';
import '../../css/x/xr63oabhf.css';
import '../../css/z/zof6ecbwg.css';
import '../../css/c/chudvl4gl.css';
import '../../css/v/vjr8b9jwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="iklt5abmc"/><path class="jb4b8-pga"/><path class="wm-shine xr63oabhf"/><path class="wm-k zof6ecbwg"/><path class="chudvl4gl wm-a"/><path class="vjr8b9jwh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:shield-user",
	});
}

export default Component;
