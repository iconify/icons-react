import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hrj-_jxvv.css';
import '../../css/z/zrmg6obpw.css';
import '../../css/l/lzwnn5fmy.css';
import '../../css/a/aixssybsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hrj-_jxvv"/><path class="zrmg6obpw"/><path class="lzwnn5fmy"/><path class="aixssybsy"/></g>`,
		"fallback": "fmicon:chart-3",
	});
}

export default Component;
