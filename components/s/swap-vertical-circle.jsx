import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/btzci4bpl.css';
import '../../css/a/aramx9bpf.css';
import '../../css/f/fvuwe6uxn.css';
import '../../css/p/pgd1hcbaz.css';
import '../../css/h/ha_gvac0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="btzci4bpl"/><path class="aramx9bpf"/><path class="fvuwe6uxn"/><path class="pgd1hcbaz"/><path class="ha_gvac0t"/></g>`,
		"fallback": "biskit:swap-vertical-circle",
	});
}

export default Component;
