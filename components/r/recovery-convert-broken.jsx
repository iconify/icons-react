import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/ts_665_id.css';
import '../../css/z/zslkv2b1n.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ts_665_id"/><path class="zslkv2b1n"/><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/></g>`,
		"fallback": "fmicon:recovery-convert-broken",
	});
}

export default Component;
