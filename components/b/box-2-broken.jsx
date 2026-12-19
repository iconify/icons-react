import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vi2w-8bpg.css';
import '../../css/a/adm5quhcn.css';
import '../../css/l/ly0ydeb9k.css';
import '../../css/p/pzeibwcxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vi2w-8bpg"/><path class="adm5quhcn"/><path class="ly0ydeb9k"/><path class="pzeibwcxk"/></g>`,
		"fallback": "fmicon:box-2-broken",
	});
}

export default Component;
