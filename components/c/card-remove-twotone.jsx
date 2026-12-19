import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/brxz4pbyf.css';
import '../../css/m/m4k57zndv.css';
import '../../css/k/kfneeg5jl.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/v/vg66_q59m.css';
import '../../css/y/ypd3j1rcw.css';
import '../../css/i/ios6ftbjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="brxz4pbyf"/><path class="m4k57zndv"/><path class="kfneeg5jl"/><g class="fj-6xh4wb"><path class="vg66_q59m"/><path class="ypd3j1rcw"/></g><path class="ios6ftbjb"/></g>`,
		"fallback": "fmicon:card-remove-twotone",
	});
}

export default Component;
