import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jzcfmxbdn.css';
import '../../css/z/zhaovdbik.css';
import '../../css/d/d8luqe1rf.css';
import '../../css/x/xyjvvk3qx.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="jzcfmxbdn"/><path class="wm-shine zhaovdbik"/><path class="d8luqe1rf wm-k"/><path class="wm-a xyjvvk3qx"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:cable",
	});
}

export default Component;
