import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b102kr28r.css';
import '../../css/o/o2vqd9jqx.css';
import '../../css/m/mp7wzum8k.css';
import '../../css/q/q3k7bdbsw.css';
import '../../css/p/pnfcfrbkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b102kr28r"/><path class="o2vqd9jqx"/><path class="mp7wzum8k"/><path class="q3k7bdbsw"/><path class="pnfcfrbkq"/></g>`,
		"fallback": "fmicon:quote-down-broken",
	});
}

export default Component;
