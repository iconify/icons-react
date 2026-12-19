import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aazffkb2f.css';
import '../../css/w/wu38ahk4p.css';
import '../../css/c/c8dx89btv.css';
import '../../css/e/e-fmdcbcy.css';
import '../../css/a/a9zhesbuq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aazffkb2f"/><path class="wu38ahk4p"/><path class="c8dx89btv"/><path class="e-fmdcbcy"/><path class="a9zhesbuq"/></g>`,
		"fallback": "fmicon:timer-pause-twotone",
	});
}

export default Component;
