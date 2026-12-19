import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gjytu_k-s.css';
import '../../css/p/py0n0lbhr.css';
import '../../css/g/gb97g28mf.css';
import '../../css/p/pt9my94lq.css';
import '../../css/q/qiect_bzm.css';
import '../../css/x/xe6v-cb6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gjytu_k-s"/><path class="py0n0lbhr"/><path class="gb97g28mf"/><path class="pt9my94lq"/><path class="qiect_bzm"/><path class="xe6v-cb6a"/></g>`,
		"fallback": "fmicon:play-add-broken",
	});
}

export default Component;
