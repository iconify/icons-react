import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n5pebyghc.css';
import '../../css/z/zzaqr7b_o.css';
import '../../css/l/lhkppvuna.css';
import '../../css/p/phz3qzbtn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n5pebyghc"/><path class="zzaqr7b_o"/><path class="lhkppvuna"/><path class="phz3qzbtn"/></g>`,
		"fallback": "biskit:first-aid",
	});
}

export default Component;
