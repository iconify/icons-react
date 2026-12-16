import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/uvbteubpx.css';
import '../../css/u/ur9czcb2s.css';
import '../../css/x/xnrq28jdh.css';
import '../../css/t/to2ebcqvo.css';
import '../../css/t/tlurwkbds.css';
import '../../css/v/vtnufqzmk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="uvbteubpx wm-deco"/><path class="ur9czcb2s wm-deco"/><path class="wm-deco xnrq28jdh"/><path class="to2ebcqvo wm-k"/><path class="tlurwkbds wm-a"/><path class="vtnufqzmk wm-k"/></g>`,
		"fallback": "withicons:tractor-blueprint",
	});
}

export default Component;
