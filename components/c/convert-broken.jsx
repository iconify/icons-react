import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m8ymmqi4w.css';
import '../../css/n/ngfgobbzu.css';
import '../../css/k/k5bop8bmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m8ymmqi4w"/><path class="ngfgobbzu"/><path class="k5bop8bmy"/></g>`,
		"fallback": "fmicon:convert-broken",
	});
}

export default Component;
