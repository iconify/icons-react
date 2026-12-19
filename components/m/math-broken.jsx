import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pw26gdcmf.css';
import '../../css/o/ol59gerjo.css';
import '../../css/o/o2wlsrbzd.css';
import '../../css/r/r02veyb1p.css';
import '../../css/u/ugr3zrqzt.css';
import '../../css/d/db440ckou.css';
import '../../css/t/togzprbrx.css';
import '../../css/m/mjaxhmbhy.css';
import '../../css/e/ec36jvp1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pw26gdcmf"/><path class="ol59gerjo"/><path class="o2wlsrbzd"/><path class="r02veyb1p"/><path class="ugr3zrqzt"/><path class="db440ckou"/><path class="togzprbrx"/><path class="mjaxhmbhy"/><path class="ec36jvp1x"/></g>`,
		"fallback": "fmicon:math-broken",
	});
}

export default Component;
