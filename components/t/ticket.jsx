import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgxyo_gfx.css';
import '../../css/z/zzaz8lbof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qgxyo_gfx"/><path class="zzaz8lbof"/></g>`,
		"fallback": "fmicon:ticket",
	});
}

export default Component;
