import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/r/r-zvhbc4e.css';
import '../../css/m/madifepsi.css';
import '../../css/k/k1odadc-t.css';
import '../../css/m/mi41zebuh.css';
import '../../css/p/pacsek1is.css';
import '../../css/g/gc5llsfdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="r-zvhbc4e"/><path class="madifepsi"/><path class="k1odadc-t"/><path class="mi41zebuh"/><path class="pacsek1is"/><path class="gc5llsfdv"/></g>`,
		"fallback": "fmicon:broom-broken",
	});
}

export default Component;
