import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p3mp7331o.css';
import '../../css/r/rmu0vqbxw.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p3mp7331o"/><path class="rmu0vqbxw"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:enjin-coin-enj-broken",
	});
}

export default Component;
