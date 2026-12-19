import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/e/e6r2ovt3w.css';
import '../../css/x/xzu1g7j1m.css';
import '../../css/p/pjw5klbkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uwx98z57t"/><path class="e6r2ovt3w"/><path class="xzu1g7j1m"/><path class="pjw5klbkg"/></g>`,
		"fallback": "fmicon:receive-square-broken",
	});
}

export default Component;
