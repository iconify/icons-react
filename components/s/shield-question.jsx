import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/reshl9bws.css';
import '../../css/x/xr63oabhf.css';
import '../../css/z/zof6ecbwg.css';
import '../../css/y/yb315_b7r.css';
import '../../css/v/vjr8b9jwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="reshl9bws"/><path class="wm-shine xr63oabhf"/><path class="wm-k zof6ecbwg"/><path class="wm-a yb315_b7r"/><path class="vjr8b9jwh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:shield-question",
	});
}

export default Component;
