import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qb8r96btl.css';
import '../../css/x/xf6vfm_3a.css';
import '../../css/o/o6spcibqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="qb8r96btl wm-k"/><path class="wm-a xf6vfm_3a"/><path class="o6spcibqo wm-deco"/></g>`,
		"fallback": "withicons-kawaii:list-collapse",
	});
}

export default Component;
