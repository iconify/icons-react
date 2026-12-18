import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q30-cubdp.css';
import '../../css/b/bz1glo9ul.css';
import '../../css/n/ngmtm7-tc.css';
import '../../css/g/gvadpobhy.css';
import '../../css/m/mluddbcaz.css';
import '../../css/a/aezllxbqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q30-cubdp"/><circle class="bz1glo9ul"/><circle class="ngmtm7-tc"/><circle class="gvadpobhy"/><circle class="mluddbcaz"/><circle class="aezllxbqx"/></g>`,
		"fallback": "nodo:moon-waning-gibbous",
	});
}

export default Component;
