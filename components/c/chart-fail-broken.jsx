import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sz14lub0c.css';
import '../../css/r/rp38qmxjf.css';
import '../../css/h/h_ohm7bbp.css';
import '../../css/n/n2fe_2twb.css';
import '../../css/l/li-43pb8r.css';
import '../../css/u/utdb8_bzs.css';
import '../../css/b/bfx8flbhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sz14lub0c"/><path class="rp38qmxjf"/><path class="h_ohm7bbp"/><path class="n2fe_2twb"/><path class="li-43pb8r"/><path class="utdb8_bzs"/><path class="bfx8flbhj"/></g>`,
		"fallback": "fmicon:chart-fail-broken",
	});
}

export default Component;
