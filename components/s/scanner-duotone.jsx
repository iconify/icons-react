import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/s6crag3mj.css';
import '../../css/r/r4t5wml5h.css';
import '../../css/s/sg-x31bdb.css';
import '../../css/v/v9ee11vtg.css';
import '../../css/p/pzs2e95-k.css';
import '../../css/g/gw8tzszqo.css';
import '../../css/z/z2_vg1hsl.css';
import '../../css/g/g9g_zbb7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="s6crag3mj"/><path class="r4t5wml5h"/><path class="sg-x31bdb"/><path class="v9ee11vtg"/><path class="pzs2e95-k"/></g><path class="gw8tzszqo"/><path class="z2_vg1hsl"/><path class="g9g_zbb7v"/></g>`,
		"fallback": "fmicon:scanner-duotone",
	});
}

export default Component;
