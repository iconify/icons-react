import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kfptu1bal.css';
import '../../css/p/pkg1cwb8e.css';
import '../../css/e/eu3sbh2vm.css';
import '../../css/x/x62np5b7z.css';
import '../../css/h/hwk-0-b1l.css';
import '../../css/t/tznysobnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kfptu1bal"/><path class="pkg1cwb8e"/><path class="eu3sbh2vm"/><path class="x62np5b7z"/><path class="hwk-0-b1l"/><path class="tznysobnt"/></g>`,
		"fallback": "fmicon:radio-broken",
	});
}

export default Component;
