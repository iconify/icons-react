import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/i/iz8dyqbvm.css';
import '../../css/z/z0l4w5bdh.css';
import '../../css/g/gdnpz_0zb.css';
import '../../css/q/qmnzekebw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jncajpesr"/><path class="iz8dyqbvm"/><path class="z0l4w5bdh"/><path class="gdnpz_0zb"/><path class="qmnzekebw"/></g>`,
		"fallback": "biskit:movie-check",
	});
}

export default Component;
