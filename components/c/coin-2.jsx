import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vz8ivl9bq.css';
import '../../css/d/dus_6_b1z.css';
import '../../css/z/zozbvbyun.css';
import '../../css/h/hf8sabc6u.css';
import '../../css/v/vx36rhbka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vz8ivl9bq"/><path class="dus_6_b1z"/><path class="zozbvbyun"/><path class="hf8sabc6u"/><path class="vx36rhbka"/></g>`,
		"fallback": "fmicon:coin-2",
	});
}

export default Component;
