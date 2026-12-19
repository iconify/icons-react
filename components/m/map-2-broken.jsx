import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cbmbppteh.css';
import '../../css/e/egxw8nbcn.css';
import '../../css/b/bhcnj9bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cbmbppteh"/><path class="egxw8nbcn"/><path class="bhcnj9bmi"/></g>`,
		"fallback": "fmicon:map-2-broken",
	});
}

export default Component;
