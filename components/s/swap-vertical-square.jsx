import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fvuwe6uxn.css';
import '../../css/p/pgd1hcbaz.css';
import '../../css/b/btzci4bpl.css';
import '../../css/a/aramx9bpf.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fvuwe6uxn"/><path class="pgd1hcbaz"/><path class="btzci4bpl"/><path class="aramx9bpf"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:swap-vertical-square",
	});
}

export default Component;
