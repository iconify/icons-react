import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l3fe_2bvk.css';
import '../../css/x/xgj2oabur.css';
import '../../css/n/n8-fr8bra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="l3fe_2bvk wm-k"/><path class="wm-a xgj2oabur"/><path class="n8-fr8bra wm-deco"/></g>`,
		"fallback": "withicons-kawaii:arrow-right-left",
	});
}

export default Component;
