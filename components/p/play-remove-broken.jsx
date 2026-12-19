import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ee7k38byb.css';
import '../../css/x/xcsm60brv.css';
import '../../css/i/imi5iyxrc.css';
import '../../css/i/i1m9jmb1p.css';
import '../../css/p/pt9my94lq.css';
import '../../css/x/xe6v-cb6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ee7k38byb"/><path class="xcsm60brv"/><path class="imi5iyxrc"/><path class="i1m9jmb1p"/><path class="pt9my94lq"/><path class="xe6v-cb6a"/></g>`,
		"fallback": "fmicon:play-remove-broken",
	});
}

export default Component;
