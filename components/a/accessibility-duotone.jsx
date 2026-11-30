import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/orjynvb3z.css';
import '../../css/q/qb56xlxti.css';
import '../../css/a/a23lvpknx.css';
import '../../css/k/k9_bgfmnd.css';
import '../../css/u/u-z8kbbls.css';
import '../../css/v/v-tmo4bdx.css';
import '../../css/x/x67g_fune.css';
import '../../css/r/rxwa0m84a.css';
import '../../css/q/qiwh00bql.css';
import '../../css/a/aim0ujbji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="orjynvb3z"/><path class="qb56xlxti"/><path class="a23lvpknx"/><path class="k9_bgfmnd"/><path class="u-z8kbbls"/><path class="v-tmo4bdx"/><path class="x67g_fune"/><path class="rxwa0m84a"/><path class="qiwh00bql"/><path class="aim0ujbji"/></g>`,
		"fallback": "kineticons:accessibility-duotone",
	});
}

export default Component;
